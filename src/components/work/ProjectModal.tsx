import React, { useEffect } from 'react';
import { Project } from '../../data/projects';
import { X, ExternalLink, Github, Sparkles, CheckCircle2, Cpu, Layers } from 'lucide-react';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 10000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
      }}
    >
      {/* Frosted Backdrop */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(11, 17, 16, 0.85)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
        }}
        onClick={onClose}
      />

      {/* Modal Card */}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          width: 'min(920px, 94vw)',
          maxHeight: '88vh',
          overflowY: 'auto',
          backgroundColor: '#fdf1e1',
          color: '#111411',
          borderRadius: '28px',
          boxShadow: '0 32px 80px rgba(0, 0, 0, 0.65)',
        }}
      >
        {/* Header Banner */}
        <div
          style={{
            position: 'relative',
            padding: '48px 40px 36px',
            backgroundColor: '#f5e8d3',
            borderTopLeftRadius: '28px',
            borderTopRightRadius: '28px',
            borderBottom: '1px solid rgba(17, 20, 17, 0.1)',
          }}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            style={{
              position: 'absolute',
              top: '24px',
              right: '24px',
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              backgroundColor: '#111411',
              color: '#fdf1e1',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              border: 'none',
            }}
            aria-label="Close modal"
          >
            <X size={20} />
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
            <span
              style={{
                padding: '4px 12px',
                borderRadius: '999px',
                backgroundColor: '#111411',
                color: '#fdf1e1',
                fontSize: '11px',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
              }}
            >
              {project.category}
            </span>
            <span
              style={{
                color: '#6b7280',
                fontSize: '13px',
                fontWeight: 600,
              }}
            >
              {project.year} · {project.status}
            </span>
          </div>

          <h2
            id="modal-project-title"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.4rem, 4.5vw, 3.6rem)',
              fontWeight: 500,
              lineHeight: 1.05,
              letterSpacing: '-0.03em',
              margin: '0 0 16px',
              color: '#111411',
            }}
          >
            {project.title}
          </h2>

          <p
            style={{
              fontSize: '1.2rem',
              lineHeight: 1.4,
              color: '#212a26',
              maxWidth: '680px',
              margin: 0,
            }}
          >
            {project.tagline}
          </p>

          {/* Action Buttons */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', marginTop: '28px' }}>
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '12px 24px',
                  borderRadius: '999px',
                  backgroundColor: '#111411',
                  color: '#fdf1e1',
                  fontWeight: 700,
                  fontSize: '14px',
                  textDecoration: 'none',
                  boxShadow: '0 8px 24px rgba(0, 0, 0, 0.2)',
                }}
              >
                <Github size={18} />
                <span>View GitHub Repository</span>
                <ExternalLink size={14} />
              </a>
            )}

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '12px 24px',
                  borderRadius: '999px',
                  backgroundColor: '#d77650',
                  color: '#fdf1e1',
                  fontWeight: 700,
                  fontSize: '14px',
                  textDecoration: 'none',
                }}
              >
                <Sparkles size={18} />
                <span>Live Demo</span>
                <ExternalLink size={14} />
              </a>
            )}
          </div>
        </div>

        {/* Content Body */}
        <div style={{ padding: '40px' }}>
          {/* Metrics Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
              gap: '16px',
              marginBottom: '36px',
            }}
          >
            {project.metrics.map((metric, i) => (
              <div
                key={i}
                style={{
                  padding: '20px',
                  borderRadius: '16px',
                  backgroundColor: '#f5e8d3',
                  border: '1px solid rgba(17, 20, 17, 0.08)',
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '2rem',
                    fontWeight: 500,
                    color: '#d77650',
                    marginBottom: '4px',
                  }}
                >
                  {metric.value}
                </div>
                <div
                  style={{
                    fontSize: '12px',
                    fontWeight: 700,
                    color: '#55655e',
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                  }}
                >
                  {metric.label}
                </div>
              </div>
            ))}
          </div>

          {/* Tech Stack Chips */}
          <div style={{ marginBottom: '36px' }}>
            <h4
              style={{
                fontSize: '12px',
                fontWeight: 800,
                textTransform: 'uppercase',
                letterSpacing: '0.12em',
                color: '#d77650',
                marginBottom: '12px',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <Layers size={14} /> Technology Stack
            </h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  style={{
                    padding: '6px 14px',
                    borderRadius: '999px',
                    backgroundColor: 'rgba(17, 20, 17, 0.08)',
                    fontSize: '13px',
                    fontWeight: 600,
                    color: '#111411',
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Deep Dive Sections */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '32px' }}>
            {/* Problem Statement */}
            <div>
              <h3
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.35rem',
                  fontWeight: 800,
                  color: '#111411',
                  marginBottom: '8px',
                }}
              >
                The Challenge
              </h3>
              <p style={{ fontSize: '1.05rem', lineHeight: 1.6, color: '#2b3832', margin: 0 }}>
                {project.problem}
              </p>
            </div>

            {/* Architectural Approach */}
            <div>
              <h3
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.35rem',
                  fontWeight: 800,
                  color: '#111411',
                  marginBottom: '12px',
                }}
              >
                Engineering Approach
              </h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '12px' }}>
                {project.approach.map((item, index) => (
                  <li
                    key={index}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '12px',
                      fontSize: '1rem',
                      lineHeight: 1.5,
                      color: '#212a26',
                    }}
                  >
                    <span
                      style={{
                        minWidth: '24px',
                        height: '24px',
                        borderRadius: '50%',
                        backgroundColor: '#111411',
                        color: '#fdf1e1',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '12px',
                        fontWeight: 700,
                        marginTop: '2px',
                      }}
                    >
                      {index + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Key Features */}
            <div>
              <h3
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.35rem',
                  fontWeight: 800,
                  color: '#111411',
                  marginBottom: '12px',
                }}
              >
                Key Features
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '10px' }}>
                {project.keyFeatures.map((feat, i) => (
                  <div
                    key={i}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      padding: '14px',
                      borderRadius: '12px',
                      backgroundColor: '#f5e8d3',
                      fontSize: '0.95rem',
                      color: '#111411',
                      fontWeight: 500,
                    }}
                  >
                    <CheckCircle2 size={16} color="#d77650" style={{ minWidth: '16px' }} />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Technical Architecture Note */}
            <div
              style={{
                padding: '24px',
                borderRadius: '16px',
                backgroundColor: '#111411',
                color: '#fdf1e1',
              }}
            >
              <h4
                style={{
                  fontSize: '12px',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.12em',
                  color: '#e9a05a',
                  marginBottom: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <Cpu size={14} /> Architecture & System Insights
              </h4>
              <p style={{ fontSize: '0.95rem', lineHeight: 1.5, color: 'rgba(253, 241, 225, 0.85)', margin: 0 }}>
                {project.techDeepDive}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
