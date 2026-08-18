import React, { useEffect, useRef, useState, useCallback } from 'react';
import { AtmosphereCanvas } from './AtmosphereCanvas';
import { SightsTrack } from '../work/SightsTrack';
import { computeScrollRig } from './scrollRig';
import type { Project } from '../../data/projects';
import { useUIStore } from '../../store/ui';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface CinemaStageProps {
  onOpenProject: (project: Project) => void;
  onNavigateSection: (section: string) => void;
}

export const CinemaStage: React.FC<CinemaStageProps> = ({ onOpenProject, onNavigateSection }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const setActiveSection = useUIStore((state) => state.setActiveSection);
  const setScrollProgress = useUIStore((state) => state.setScrollProgress);

  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [scrollProgress, setLocalProgress] = useState(0);

  const handleOpenProjectCallback = useCallback((project: Project) => {
    onOpenProject(project);
  }, [onOpenProject]);

  useEffect(() => {
    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMx = 0;
    let currentMy = 0;
    let rafId: number;

    const handlePointerMove = (e: PointerEvent) => {
      targetMouseX = (e.clientX / window.innerWidth) - 0.5;
      targetMouseY = (e.clientY / window.innerHeight) - 0.5;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const updateLoop = () => {
      if (!sectionRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const maxScroll = sectionRef.current.offsetHeight - window.innerHeight;
      const targetScroll = Math.max(0, Math.min(-rect.top, maxScroll));

      // Calm, smooth pointer damping
      currentMx += (targetMouseX - currentMx) * 0.08;
      currentMy += (targetMouseY - currentMy) * 0.08;

      setMouse({ x: currentMx, y: currentMy });

      // Single, crisp, immediate scroll computation (no double lerp)
      const rig = computeScrollRig(
        targetScroll,
        maxScroll,
        currentMx,
        currentMy,
        window.innerHeight,
        prefersReducedMotion
      );

      setLocalProgress(rig.portfolioProgress);
      setScrollProgress(rig.portfolioProgress);
      setActiveSection(rig.activeSegment);

      // Apply CSS variables directly to DOM
      const root = document.documentElement;
      root.style.setProperty('--portfolio-progress', String(rig.portfolioProgress));
      root.style.setProperty('--mx', String(rig.mx.toFixed(4)));
      root.style.setProperty('--my', String(rig.my.toFixed(4)));
      root.style.setProperty('--back-opacity', String(rig.backOpacity));
      root.style.setProperty('--back-x', rig.backX);
      root.style.setProperty('--back-y', rig.backY);
      root.style.setProperty('--back-scale', String(rig.backScale));
      root.style.setProperty('--four-y', rig.fourY);
      root.style.setProperty('--four-scale', String(rig.fourScale));
      root.style.setProperty('--bazaar-y', rig.bazaarY);
      root.style.setProperty('--blur-px', rig.blurPx);
      root.style.setProperty('--back-brightness', String(rig.backBrightness));
      root.style.setProperty('--bazaar-blur-px', rig.bazaarBlurPx);
      root.style.setProperty('--bazaar-brightness', String(rig.bazaarBrightness));
      root.style.setProperty('--bazaar-saturation', String(rig.bazaarSaturation));
      root.style.setProperty('--shade-opacity', String(rig.shadeOpacity));
      root.style.setProperty('--shade-z', String(rig.shadeZ));
      root.style.setProperty('--shade-top-alpha', String(rig.shadeTopAlpha));
      root.style.setProperty('--shade-mid-alpha', String(rig.shadeMidAlpha));
      root.style.setProperty('--shade-bottom-alpha', String(rig.shadeBottomAlpha));
      root.style.setProperty('--title-y', rig.titleY);
      root.style.setProperty('--title-scale', String(rig.titleScale));
      root.style.setProperty('--title-opacity', String(rig.titleOpacity));
      root.style.setProperty('--bridge-x', rig.bridgeX);
      root.style.setProperty('--bridge-y', rig.bridgeY);
      root.style.setProperty('--bridge-bottom', rig.bridgeBottom);
      root.style.setProperty('--bridge-width', rig.bridgeWidth);
      root.style.setProperty('--bridge-scale', String(rig.bridgeScale));
      root.style.setProperty('--split-left-x', rig.splitLeftX);
      root.style.setProperty('--split-left-y', rig.splitLeftY);
      root.style.setProperty('--split-left-scale', String(rig.splitLeftScale));
      root.style.setProperty('--split-right-x', rig.splitRightX);
      root.style.setProperty('--split-right-y', rig.splitRightY);
      root.style.setProperty('--split-right-scale', String(rig.splitRightScale));
      root.style.setProperty('--frame2-opacity', String(rig.frame2Opacity));
      root.style.setProperty('--frame2-x', rig.frame2X);
      root.style.setProperty('--frame2-y', rig.frame2Y);
      root.style.setProperty('--frame2-scale', String(rig.frame2Scale));
      root.style.setProperty('--intro-copy-y', rig.introCopyY);
      root.style.setProperty('--intro-copy-opacity', String(rig.introCopyOpacity));
      root.style.setProperty('--panel2-opacity', String(rig.panel2Opacity));
      root.style.setProperty('--panel2-y', rig.panel2Y);
      root.style.setProperty('--panel3-opacity', String(rig.panel3Opacity));
      root.style.setProperty('--panel3-y', rig.panel3Y);
      root.style.setProperty('--sights-opacity', String(rig.sightsOpacity));
      root.style.setProperty('--sights-controls-opacity', String(rig.sightsControlsOpacity));
      root.style.setProperty('--sights-y', rig.sightsY);
      root.style.setProperty('--sights-enter-x', rig.sightsEnterX);
      root.style.setProperty('--sights-scale', String(rig.sightsScale));
      root.style.setProperty('--sights-top', rig.sightsTop);
      root.style.setProperty('--sights-screen-top', rig.sightsScreenTop);
      root.style.setProperty('--sights-visibility', rig.sightsVisibility);

      rafId = requestAnimationFrame(updateLoop);
    };

    rafId = requestAnimationFrame(updateLoop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, [prefersReducedMotion, setActiveSection, setScrollProgress]);

  return (
    <section
      ref={sectionRef}
      className="cinema-scroll"
      id="cinema"
      aria-label="Shashanth Netha cinematic portfolio"
    >
      <div className="stage">
        <div className="world">
          {/* Layer 0: Sky Image */}
          <img
            className="scene-img sky-img"
            alt=""
            src="/art/sky.png"
          />

          {/* WebGL Atmospheric Canvas Layer */}
          <AtmosphereCanvas scroll={scrollProgress} mouse={mouse} />

          {/* Layer 1: Back Stack (Back-Four, Sights Track, Back-Bazaar) */}
          <div className="back-stack">
            <img
              className="scene-img back-img back-four"
              alt=""
              src="/art/back-four.png"
            />
            <SightsTrack onCardClick={handleOpenProjectCallback} />
            <img
              className="scene-img back-img back-bazaar"
              alt=""
              src="/art/back-bazaar.png"
            />
          </div>

          {/* Layer 8: Hero Eyebrow */}
          <div className="hero-eyebrow">
            <span>Creative technologist</span>
            <span aria-hidden="true">✦</span>
            <span>AI / mobile / web</span>
          </div>

          {/* Layer 7: Hero Title (In Front of Splitframe Pillars) */}
          <h1 className="hero-title">
            SHASHANTH
          </h1>

          {/* Layer 6: Foreground Split Frames */}
          <img
            className="scene-img splitframe-img splitframe-left"
            alt=""
            src="/art/splitframe-left.png"
          />
          <img
            className="scene-img splitframe-img splitframe-right"
            alt=""
            src="/art/splitframe-right.png"
          />

          {/* Layer 4: Bridge Image */}
          <img
            className="scene-img bridge-img"
            alt=""
            src="/art/bridge.png"
          />

          {/* Layer 5: Frame Two Image */}
          <img
            className="scene-img frame-two-img"
            alt=""
            src="/art/frame-two.png"
          />

          {/* Layer: Shade Gradient */}
          <div className="shade" />

          {/* Layer 12: Scroll Progress Bar */}
          <div className="scroll-progress" aria-hidden="true" />

          {/* Layer 8: Scroll Down Cue */}
          <div className="scroll-cue" aria-hidden="true">
            <span>Scroll to explore</span>
            <i />
          </div>
        </div>

        {/* Layer 9: Intro Copy */}
        <section className="intro-copy" aria-label="Portfolio overview">
          <p>
            I’m Shashanth Netha — I build useful, thoughtful digital products at the intersection of AI, mobile, and the web.
          </p>
          <div className="hero-tags" aria-label="Portfolio highlights">
            <span>AI Products</span>
            <span>Android</span>
            <span>Full-stack</span>
          </div>
          <div className="hero-links">
            <a
              href="https://github.com/shashanthnetha"
              target="_blank"
              rel="noreferrer"
            >
              View GitHub <span aria-hidden="true">↗</span>
            </a>
            <a
              href="https://www.linkedin.com/in/shashanth-pittala/"
              target="_blank"
              rel="noreferrer"
            >
              Let’s connect
            </a>
          </div>
        </section>

        {/* Layer 10: Story Panel 1 (Bridge / Selected Work) */}
        <section
          className="story-panel story-panel-bridge"
          id="work"
          aria-label="Selected work"
        >
          <h2>I turn curious ideas into products people can use.</h2>
          <p>
            From nutrition analysis to financial simulations and market intelligence, I enjoy designing practical software with a clear point of view.
          </p>
          <dl className="facts">
            <div>
              <dt>29</dt>
              <dd>Public repositories</dd>
            </div>
            <div>
              <dt>4</dt>
              <dd>Featured product explorations</dd>
            </div>
          </dl>
        </section>

        {/* Layer 10: Story Panel 2 (Bazaar / About) */}
        <section
          className="story-panel story-panel-bazaar"
          id="about"
          aria-label="About Shashanth"
        >
          <p className="panel-kicker">About / 02</p>
          <h2>Always learning. Always making.</h2>
          <p>
            I’m drawn to ambitious ideas, clean interfaces, and the small details that make technology feel useful and human.
          </p>
          <button
            className="note-button"
            type="button"
            onClick={() => onNavigateSection('skills')}
          >
            <span aria-hidden="true">↗</span>
            <span>Explore Skills & Highlights</span>
          </button>
        </section>
      </div>
    </section>
  );
};

export default CinemaStage;
