import React, { useState } from 'react';
import { SKILLS, SkillNode } from '../../data/skills';
import { Sparkles } from 'lucide-react';

export const SkillsConstellation: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [hoveredSkill, setHoveredSkill] = useState<SkillNode | null>(null);

  const categories = ['All', 'AI/ML', 'Mobile', 'Frontend', 'Backend & Cloud', 'Tools & Workflows'];

  const filteredSkills = selectedCategory === 'All'
    ? SKILLS
    : SKILLS.filter((s) => s.category === selectedCategory);

  const activeConnections = hoveredSkill ? hoveredSkill.connections : [];

  return (
    <section
      id="skills"
      style={{
        padding: '100px 32px',
        maxWidth: '1280px',
        margin: '0 auto',
        position: 'relative',
      }}
      aria-label="Skills Constellation Map"
    >
      <div style={{ textAlign: 'center', marginBottom: '44px' }}>
        <span className="panel-kicker">TECHNICAL ECOSYSTEM</span>
        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2.4rem, 4.5vw, 4rem)',
            fontWeight: 500,
            letterSpacing: '-0.03em',
            margin: '0 0 16px',
            color: '#fdf1e1',
          }}
        >
          Skills Constellation
        </h2>
        <p
          style={{
            color: 'rgba(253, 241, 225, 0.75)',
            fontSize: '1.1rem',
            maxWidth: '620px',
            margin: '0 auto',
            lineHeight: 1.5,
          }}
        >
          An interactive topological map of specialized technical capabilities spanning artificial intelligence, mobile craft, and modern systems.
        </p>

        {/* Category Filters */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '10px',
            marginTop: '28px',
          }}
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              style={{
                padding: '8px 18px',
                borderRadius: '999px',
                fontSize: '13px',
                fontFamily: 'var(--font-body)',
                fontWeight: 600,
                backgroundColor: selectedCategory === cat ? '#fdf1e1' : 'rgba(253, 241, 225, 0.1)',
                color: selectedCategory === cat ? '#111411' : '#fdf1e1',
                border: '1px solid',
                borderColor: selectedCategory === cat ? '#fdf1e1' : 'rgba(253, 241, 225, 0.25)',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Constellation Canvas Container */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '520px',
          borderRadius: '28px',
          backgroundColor: '#111715',
          border: '1px solid rgba(253, 241, 225, 0.2)',
          overflow: 'hidden',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.45)',
        }}
      >
        {/* SVG connection lines */}
        <svg
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
          }}
        >
          <defs>
            <linearGradient id="constellationLine" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fdf1e1" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#e9a05a" stopOpacity="0.5" />
            </linearGradient>
          </defs>

          {SKILLS.map((skill) =>
            skill.connections.map((targetId) => {
              const target = SKILLS.find((s) => s.id === targetId);
              if (!target) return null;
              const isHighlight =
                hoveredSkill &&
                (hoveredSkill.id === skill.id ||
                  hoveredSkill.id === target.id ||
                  (activeConnections.includes(skill.id) && activeConnections.includes(target.id)));

              return (
                <line
                  key={`${skill.id}-${target.id}`}
                  x1={`${skill.x}%`}
                  y1={`${skill.y}%`}
                  x2={`${target.x}%`}
                  y2={`${target.y}%`}
                  stroke={isHighlight ? 'url(#constellationLine)' : 'rgba(253, 241, 225, 0.12)'}
                  strokeWidth={isHighlight ? 2.5 : 1}
                  strokeDasharray={isHighlight ? 'none' : '3 3'}
                  style={{
                    transition: 'stroke 0.3s ease, stroke-width 0.3s ease',
                  }}
                />
              );
            })
          )}
        </svg>

        {/* Skill Nodes */}
        {filteredSkills.map((skill) => {
          const isHovered = hoveredSkill?.id === skill.id;
          const isConnected = hoveredSkill && activeConnections.includes(skill.id);

          return (
            <div
              key={skill.id}
              style={{
                position: 'absolute',
                left: `${skill.x}%`,
                top: `${skill.y}%`,
                transform: 'translate(-50%, -50%)',
                cursor: 'pointer',
                zIndex: isHovered ? 20 : 5,
              }}
              onMouseEnter={() => setHoveredSkill(skill)}
              onMouseLeave={() => setHoveredSkill(null)}
            >
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <div
                  style={{
                    width: isHovered ? '22px' : '14px',
                    height: isHovered ? '22px' : '14px',
                    borderRadius: '50%',
                    backgroundColor: isHovered
                      ? '#fdf1e1'
                      : isConnected
                      ? '#e9a05a'
                      : 'rgba(253, 241, 225, 0.45)',
                    boxShadow: isHovered
                      ? '0 0 20px #fdf1e1, 0 0 10px #e9a05a'
                      : isConnected
                      ? '0 0 14px #e9a05a'
                      : 'none',
                    transition: 'all 0.25s ease',
                    border: '2px solid #111715',
                  }}
                />
                <span
                  style={{
                    fontSize: '12px',
                    fontFamily: 'var(--font-body)',
                    fontWeight: isHovered ? 700 : 500,
                    color: isHovered ? '#fdf1e1' : isConnected ? '#fdf1e1' : 'rgba(253, 241, 225, 0.75)',
                    whiteSpace: 'nowrap',
                    textShadow: '0 2px 8px rgba(0, 0, 0, 0.8)',
                    transition: 'color 0.2s ease',
                  }}
                >
                  {skill.name}
                </span>
              </div>
            </div>
          );
        })}

        {/* Hovered Skill Detail Floating Pill */}
        {hoveredSkill && (
          <div
            style={{
              position: 'absolute',
              bottom: '24px',
              left: '50%',
              transform: 'translateX(-50%)',
              padding: '16px 28px',
              borderRadius: '20px',
              backgroundColor: 'rgba(17, 23, 21, 0.96)',
              border: '1px solid #fdf1e1',
              backdropFilter: 'blur(16px)',
              boxShadow: '0 16px 40px rgba(0, 0, 0, 0.6)',
              textAlign: 'center',
              maxWidth: '480px',
              zIndex: 30,
              pointerEvents: 'none',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '4px' }}>
              <Sparkles size={14} color="#e9a05a" />
              <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '16px', color: '#fdf1e1' }}>
                {hoveredSkill.name}
              </span>
              <span style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'rgba(253, 241, 225, 0.6)' }}>
                ★ {hoveredSkill.level}/5
              </span>
            </div>
            <p style={{ margin: 0, fontSize: '13px', color: 'rgba(253, 241, 225, 0.85)', lineHeight: 1.4 }}>
              {hoveredSkill.description}
            </p>
          </div>
        )}
      </div>
    </section>
  );
};
