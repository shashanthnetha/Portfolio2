import React from 'react';
import { motion } from 'framer-motion';
import { Project } from '../../data/projects';
import { useUIStore } from '../../store/ui';
import { Sparkles } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
  isActive: boolean;
  onClick: () => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, isActive, onClick }) => {
  const setCursorVariant = useUIStore((state) => state.setCursorVariant);

  return (
    <motion.article
      className={`sight-card ${isActive ? 'is-active' : ''}`}
      tabIndex={0}
      role="button"
      aria-label={`Open ${project.title} project details`}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
      onMouseEnter={() => setCursorVariant('view')}
      onMouseLeave={() => setCursorVariant('default')}
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      style={{
        background: isActive
          ? `linear-gradient(135deg, #fffbf4 0%, #f7e8ce 100%)`
          : `linear-gradient(135deg, #fdf1e1 0%, #f3dec2 100%)`,
      }}
    >
      <div className="sight-kicker">
        <span>{project.kicker}</span>
        <b>{project.number}</b>
      </div>

      <img
        className="sight-pin"
        alt=""
        src={project.pinImage}
        loading="lazy"
      />

      <div
        style={{
          position: 'absolute',
          top: '20px',
          right: '84px',
          padding: '4px 10px',
          borderRadius: '999px',
          background: 'rgba(14, 18, 16, 0.08)',
          fontSize: '10px',
          fontFamily: 'var(--font-mono)',
          fontWeight: 700,
          color: 'var(--ink)',
          textTransform: 'uppercase',
          letterSpacing: '0.08em',
        }}
      >
        {project.category}
      </div>

      <h3>{project.title}</h3>
      <p>{project.tagline}</p>

      {isActive && (
        <span
          style={{
            position: 'absolute',
            right: '24px',
            bottom: '22px',
            zIndex: 2,
            color: 'var(--ink)',
            fontSize: '0.68rem',
            fontFamily: 'var(--font-mono)',
            fontWeight: 800,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
          }}
        >
          EXPLORE <Sparkles size={12} color="#e9a05a" />
        </span>
      )}
    </motion.article>
  );
};
