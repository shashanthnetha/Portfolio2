import React from 'react';
import { TIMELINE } from '../../data/timeline';

export const Timeline: React.FC = () => {
  return (
    <section
      style={{
        padding: '80px 32px 120px',
        maxWidth: '1080px',
        margin: '0 auto',
        position: 'relative',
      }}
      aria-label="Milestones & Journey Timeline"
    >
      <div style={{ textAlign: 'center', marginBottom: '56px' }}>
        <span className="panel-kicker">TRACK RECORD & HONORS</span>
        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2.2rem, 4.5vw, 3.8rem)',
            fontWeight: 500,
            letterSpacing: '-0.03em',
            margin: '0 0 16px',
            color: '#fdf1e1',
          }}
        >
          Milestones & Journey
        </h2>
      </div>

      {/* Timeline List */}
      <div style={{ position: 'relative' }}>
        {/* Vertical Spine */}
        <div
          style={{
            position: 'absolute',
            top: '20px',
            bottom: '20px',
            left: '24px',
            width: '2px',
            background: 'linear-gradient(180deg, #fdf1e1 0%, #79b7dd 50%, rgba(253, 241, 225, 0.15) 100%)',
          }}
        />

        <div style={{ display: 'grid', gap: '36px' }}>
          {TIMELINE.map((event, index) => (
            <div
              key={index}
              style={{
                position: 'relative',
                paddingLeft: '64px',
              }}
            >
              {/* Spine Node Dot */}
              <div
                style={{
                  position: 'absolute',
                  left: '16px',
                  top: '10px',
                  width: '18px',
                  height: '18px',
                  borderRadius: '50%',
                  backgroundColor: '#0b1110',
                  border: '3px solid #fdf1e1',
                  boxShadow: '0 0 14px rgba(253, 241, 225, 0.6)',
                  zIndex: 2,
                }}
              />

              {/* Event Card */}
              <div
                style={{
                  padding: '32px',
                  borderRadius: '24px',
                  backgroundColor: '#fdf1e1',
                  color: '#111411',
                  boxShadow: '0 16px 40px rgba(0, 0, 0, 0.25)',
                }}
              >
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '12px', marginBottom: '8px' }}>
                  <span
                    style={{
                      fontSize: '13px',
                      fontWeight: 800,
                      color: '#d77650',
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                    }}
                  >
                    {event.year}
                  </span>
                  {event.badge && (
                    <span
                      style={{
                        padding: '4px 12px',
                        borderRadius: '999px',
                        backgroundColor: '#111411',
                        color: '#fdf1e1',
                        fontSize: '12px',
                        fontWeight: 700,
                      }}
                    >
                      {event.badge}
                    </span>
                  )}
                </div>

                <h3
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.35rem',
                    fontWeight: 800,
                    color: '#111411',
                    margin: '0 0 6px',
                  }}
                >
                  {event.title}
                </h3>

                <p
                  style={{
                    fontSize: '13px',
                    color: '#4a5550',
                    margin: '0 0 14px',
                    fontWeight: 600,
                  }}
                >
                  {event.organization} · {event.location}
                </p>

                <p
                  style={{
                    fontSize: '1.02rem',
                    lineHeight: 1.55,
                    color: '#212a26',
                    margin: 0,
                  }}
                >
                  {event.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
