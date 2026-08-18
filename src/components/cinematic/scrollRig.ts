import { clamp, smoothstep, segmentInOut } from '../../hooks/useScrollSegments';

export interface RigVariables {
  portfolioProgress: number;
  mx: number;
  my: number;
  backOpacity: number;
  backX: string;
  backY: string;
  backScale: number;
  fourY: string;
  fourScale: number;
  bazaarY: string;
  blurPx: string;
  backBrightness: number;
  bazaarBlurPx: string;
  bazaarBrightness: number;
  bazaarSaturation: number;
  shadeOpacity: number;
  shadeZ: number;
  shadeTopAlpha: number;
  shadeMidAlpha: number;
  shadeBottomAlpha: number;
  titleY: string;
  titleScale: number;
  titleOpacity: number;
  bridgeX: string;
  bridgeY: string;
  bridgeBottom: string;
  bridgeWidth: string;
  bridgeScale: number;
  splitLeftX: string;
  splitLeftY: string;
  splitLeftScale: number;
  splitRightX: string;
  splitRightY: string;
  splitRightScale: number;
  frame2Opacity: number;
  frame2X: string;
  frame2Y: string;
  frame2Scale: number;
  introCopyY: string;
  introCopyOpacity: number;
  panel2Opacity: number;
  panel2Y: string;
  panel3Opacity: number;
  panel3Y: string;
  sightsOpacity: number;
  sightsControlsOpacity: number;
  sightsY: string;
  sightsEnterX: string;
  sightsScale: number;
  sightsTop: string;
  sightsScreenTop: string;
  sightsVisibility: string;
  activeSegment: string;
}

export function computeScrollRig(
  smoothScroll: number,
  maxScroll: number,
  mouseX: number,
  mouseY: number,
  windowHeight: number,
  reducedMotion: boolean
): RigVariables {
  const mx = reducedMotion ? 0 : mouseX;
  const my = reducedMotion ? 0 : mouseY;

  // Frame 2: Bridge story (560 -> 900 in, 1300 -> 1620 out)
  const frame2 = segmentInOut(smoothScroll, 560, 900, 1300, 1620);
  // Frame 3: Bazaar story (1760 -> 2140 in, 2540 -> 2720 out)
  const frame3 = segmentInOut(smoothScroll, 1760, 2140, 2540, 2720);

  const progress = clamp(smoothScroll / 2700);
  const portfolioProgress = clamp(smoothScroll / (maxScroll || 5000));
  const introExit = smoothstep(90, 650, smoothScroll);

  // Sights enter strictly AFTER Frame 3 exits (2760 -> 3400) -> Zero overlap!
  const sightsEnterRaw = smoothstep(2760, 3400, smoothScroll);
  const sightsEnter = Math.pow(sightsEnterRaw, 1.4);
  const sightsControlsEnter = smoothstep(3200, 3450, smoothScroll);

  const blurActive = clamp(frame2.active + frame3.active);
  const frame2Opacity = frame2.active * (1 - frame3.enter);
  const splitDrift = Math.pow(frame2.enter, 1.5);
  const panel2Opacity = frame2.active * (1 - frame2.exit);
  const panel3Opacity = frame3.active * (1 - frame3.exit);
  const backScale = 0.76 + progress * 0.2 + frame2.enter * 0.18 + frame3.enter * 0.16;
  const sharedHeroY = progress * -74;
  const sharedHeroScale = progress * 0.23;

  const sightsScreenTop = Math.min(220, Math.max(112, windowHeight * 0.19)) - 50;
  const sightsParentTop = windowHeight - (windowHeight - sightsScreenTop) / backScale;

  let activeSegment = 'intro';
  if (smoothScroll >= 2760) activeSegment = 'projects';
  else if (smoothScroll >= 1650) activeSegment = 'about';
  else if (smoothScroll >= 560) activeSegment = 'work';

  return {
    portfolioProgress,
    mx,
    my,
    backOpacity: 1 - frame2.active * 0.06,
    backX: `${mx * -4}px`,
    backY: `${my * -2}px`,
    backScale,
    fourY: `${10 + progress * 10}vh`,
    fourScale: 0.78 + progress * 0.16,
    bazaarY: `${20 - progress * 8}vh`,
    blurPx: `${blurActive * 14}px`,
    backBrightness: 1 - blurActive * 0.255,
    bazaarBlurPx: `${frame2.active * 14}px`,
    bazaarBrightness: 1 - frame2.active * 0.255 - frame3.active * 0.06,
    bazaarSaturation: 1 + frame3.active * 0.18,
    shadeOpacity: 1,
    shadeZ: frame2.active > 0.02 ? 2 : 0,
    shadeTopAlpha: blurActive * 0.465,
    shadeMidAlpha: blurActive * 0.42,
    shadeBottomAlpha: blurActive * 0.51,
    titleY: `${introExit * -210}px`,
    titleScale: 1 - introExit * 0.08,
    titleOpacity: 1 - introExit,
    bridgeX: `calc(-50% + ${mx * 6}px)`,
    bridgeY: `${my * 4 + sharedHeroY - frame2.exit * 760}px`,
    bridgeBottom: `${5 - frame2.enter * 13}vh`,
    bridgeWidth: `${67.2 + frame2.enter * 37.8}vw`,
    bridgeScale: 1.02 + sharedHeroScale + frame2.exit * 0.46,
    splitLeftX: `calc(-50% + ${-splitDrift * 46}vw + ${mx * 6}px)`,
    splitLeftY: `${my * 4 + sharedHeroY - splitDrift * 180}px`,
    splitLeftScale: 1 + sharedHeroScale + frame2.enter * 0.74,
    splitRightX: `calc(-50% + ${splitDrift * 46}vw + ${mx * 6}px)`,
    splitRightY: `${my * 4 + sharedHeroY - splitDrift * 180}px`,
    splitRightScale: 1 + sharedHeroScale + frame2.enter * 0.74,
    frame2Opacity,
    frame2X: `calc(-50% + ${mx * 4}px)`,
    frame2Y: `calc(-50% + ${my * 3 - frame2.exit * 150}px)`,
    frame2Scale: 1.06 + frame2.enter * 0.08 + frame2.exit * 0.08,
    introCopyY: `${introExit * 90}px`,
    introCopyOpacity: 1 - introExit,
    panel2Opacity,
    panel2Y: `calc(-50% + ${-frame2.exit * 86 + (1 - frame2.enter) * 58}px)`,
    panel3Opacity,
    panel3Y: `calc(-50% + ${-frame3.exit * 86 + (1 - frame3.enter) * 58}px)`,
    sightsOpacity: sightsEnter,
    sightsControlsOpacity: sightsControlsEnter,
    sightsY: '0px',
    sightsEnterX: `${(1 - sightsEnter) * 120}vw`,
    sightsScale: 1 / backScale,
    sightsTop: `${sightsParentTop}px`,
    sightsScreenTop: `${sightsScreenTop}px`,
    sightsVisibility: sightsEnter > 0.01 ? 'visible' : 'hidden',
    activeSegment,
  };
}
