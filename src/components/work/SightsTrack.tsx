import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Project, PROJECTS } from '../../data/projects';

interface SightsTrackProps {
  onCardClick: (project: Project) => void;
}

export const SightsTrack: React.FC<SightsTrackProps> = ({ onCardClick }) => {
  const originalCount = PROJECTS.length;
  const [activeSight, setActiveSight] = useState(originalCount);
  const [isJumping, setIsJumping] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const pauseUntilRef = useRef<number>(0);

  // Triple set for seamless infinite looping
  const tripleProjects = [...PROJECTS, ...PROJECTS, ...PROJECTS];

  const updateShift = useCallback((index: number) => {
    if (!trackRef.current) return;
    const firstCard = trackRef.current.querySelector<HTMLElement>('.sight-card');
    if (!firstCard) return;
    const cardWidth = firstCard.offsetWidth;
    const gap = parseFloat(getComputedStyle(trackRef.current).columnGap || '20');
    const shift = -(cardWidth + gap) * index;
    document.documentElement.style.setProperty('--sights-shift', `${shift}px`);
  }, []);

  const moveSlider = useCallback((dir: number, isAuto = false) => {
    if (!isAuto) {
      pauseUntilRef.current = Date.now() + 3000;
    }
    setActiveSight((prev) => prev + dir);
  }, []);

  useEffect(() => {
    updateShift(activeSight);
  }, [activeSight, updateShift]);

  useEffect(() => {
    const handleTransitionEnd = (e: TransitionEvent) => {
      if (e.target === trackRef.current && e.propertyName === 'transform') {
        if (activeSight >= originalCount * 2) {
          setIsJumping(true);
          setActiveSight((prev) => prev - originalCount);
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              setIsJumping(false);
            });
          });
        } else if (activeSight < originalCount) {
          setIsJumping(true);
          setActiveSight((prev) => prev + originalCount);
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              setIsJumping(false);
            });
          });
        }
      }
    };

    const track = trackRef.current;
    if (track) {
      track.addEventListener('transitionend', handleTransitionEnd);
    }
    return () => {
      if (track) {
        track.removeEventListener('transitionend', handleTransitionEnd);
      }
    };
  }, [activeSight, originalCount]);

  // Autoplay timer
  useEffect(() => {
    const interval = setInterval(() => {
      if (Date.now() >= pauseUntilRef.current) {
        moveSlider(1, true);
      }
    }, 2800);

    return () => clearInterval(interval);
  }, [moveSlider]);

  const activeIndex = (activeSight % originalCount + originalCount) % originalCount;
  const currentProject = PROJECTS[activeIndex];

  return (
    <>
      <section className="sights-slider" id="projects" aria-label="Featured projects slider">
        <div
          ref={trackRef}
          className={`sights-track ${isJumping ? 'is-jumping' : ''}`}
        >
          {tripleProjects.map((project, idx) => {
            const isActive = idx === activeSight;
            return (
              <article
                key={`${project.id}-${idx}`}
                className={`sight-card ${isActive ? 'is-active' : ''}`}
                tabIndex={0}
                role="button"
                aria-label={`Open ${project.title} project card`}
                onClick={() => onCardClick(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onCardClick(project);
                  }
                }}
              >
                <span className="sight-kicker">
                  {project.kicker} <b>{project.number}</b>
                </span>
                <img
                  className="sight-pin"
                  alt=""
                  src={project.pinImage}
                />
                <h3>{project.title}</h3>
                <p>{project.tagline}</p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Sights Next / Prev Controls */}
      <div className="sights-controls" aria-label="Slider controls">
        <button
          className="sight-nav sight-prev"
          aria-label="Previous sight"
          onClick={() => moveSlider(-1)}
        >
          ←
        </button>
        <button
          className="sight-nav sight-next"
          aria-label="Next sight"
          onClick={() => moveSlider(1)}
        >
          →
        </button>
      </div>

      {/* Dynamic Project Status Pill */}
      <div className="project-status" aria-live="polite">
        <span className="project-status-label">Featured work</span>
        <span className="project-status-name">{currentProject?.title || 'NutriLens'}</span>
        <span className="project-status-count">
          {String(activeIndex + 1).padStart(2, '0')} / {String(originalCount).padStart(2, '0')}
        </span>
      </div>
    </>
  );
};
