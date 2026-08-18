uniform float uTime;
uniform float uScroll;
uniform vec2 uMouse;
uniform vec2 uResolution;

varying vec2 vUv;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 rot = mat2(cos(0.5), sin(0.5), -sin(0.5), cos(0.5));
  for (int i = 0; i < 3; ++i) {
    v += a * noise(p);
    p = rot * p * 2.0 + vec2(50.0);
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = vUv;
  
  // 1. Gentle natural cloud drift
  vec2 cloudUv = uv * 2.0 + vec2(uTime * 0.006 + uScroll * 0.15, uTime * 0.003);
  float clouds = fbm(cloudUv) * 0.12;
  
  // 2. Soft, calm sun beam from top-left (no rotating waves)
  vec2 sunPos = vec2(0.15 + uMouse.x * 0.03, 0.95 + uMouse.y * 0.02);
  float sunDist = distance(uv, sunPos);
  float sunGlow = smoothstep(1.2, 0.0, sunDist) * 0.25;
  
  // 3. Subtle horizon mist
  float horizonHaze = smoothstep(0.4, 0.0, uv.y) * 0.18;
  
  // 4. Smooth vignette
  vec2 vigUv = (uv - 0.5) * 1.25;
  float vignette = smoothstep(1.0, 0.25, dot(vigUv, vigUv));
  
  // 5. Very subtle film grain
  float grain = (hash(uv * uResolution + fract(uTime * 15.0)) - 0.5) * 0.03;
  
  // Palette grading
  vec3 skyBase = vec3(0.474, 0.718, 0.867); // #79b7dd
  vec3 skyDeep = vec3(0.227, 0.431, 0.557); // #3a6e8e
  vec3 sunlight = vec3(0.992, 0.945, 0.882); // warm bone
  
  vec3 color = mix(skyDeep, skyBase, uv.y + clouds);
  color += sunGlow * sunlight;
  color += horizonHaze * sunlight * 0.4;
  color *= vignette;
  color += grain;
  
  gl_FragColor = vec4(color, 0.65);
}
