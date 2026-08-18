import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import vertexShader from '../../shaders/atmosphere.vert';
import fragmentShader from '../../shaders/atmosphere.frag';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface ShaderQuadProps {
  scroll: number;
  mouse: { x: number; y: number };
}

const ShaderQuad: React.FC<ShaderQuadProps> = ({ scroll, mouse }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const prefersReducedMotion = useReducedMotion();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
    }),
    []
  );

  useFrame((_state, delta) => {
    if (!materialRef.current) return;
    if (!prefersReducedMotion) {
      materialRef.current.uniforms.uTime.value += delta;
    }
    materialRef.current.uniforms.uScroll.value = scroll;
    materialRef.current.uniforms.uMouse.value.set(mouse.x, mouse.y);
  });

  return (
    <mesh ref={meshRef}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        depthWrite={false}
        depthTest={false}
        transparent={true}
      />
    </mesh>
  );
};

export const AtmosphereCanvas: React.FC<ShaderQuadProps> = ({ scroll, mouse }) => {
  return (
    <div className="atmosphere-canvas-wrap">
      <Canvas
        orthographic
        camera={{ position: [0, 0, 1], zoom: 1, left: -1, right: 1, top: 1, bottom: -1 }}
        dpr={[1, 1.5]}
        gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
      >
        <ShaderQuad scroll={scroll} mouse={mouse} />
      </Canvas>
    </div>
  );
};
