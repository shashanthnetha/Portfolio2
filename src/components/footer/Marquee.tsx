import React from 'react';

export const Marquee: React.FC = () => {
  const words = [
    'MULTIMODAL AI',
    'MOBILE CRAFT',
    'VECTOR RAG',
    'SHASHANTH NETHA',
    '1ST PRIZE @ IITH',
    'FULL-STACK SYSTEMS',
    'CREATIVE TECHNOLOGIST',
  ];

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        overflow: 'hidden',
        padding: '36px 0',
        backgroundColor: '#fdf1e1',
        color: '#111411',
        borderTop: '1px solid rgba(253, 241, 225, 0.4)',
        borderBottom: '1px solid rgba(253, 241, 225, 0.4)',
        whiteSpace: 'nowrap',
        userSelect: 'none',
      }}
      aria-hidden="true"
    >
      <div
        style={{
          display: 'inline-flex',
          gap: '40px',
          animation: 'marquee 28s linear infinite',
        }}
      >
        {[...words, ...words, ...words].map((word, i) => (
          <span
            key={i}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.6rem, 3.2vw, 2.6rem)',
              fontWeight: 500,
              letterSpacing: '-0.02em',
              color: i % 2 === 0 ? '#111411' : '#d77650',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '40px',
            }}
          >
            {word}
            <span style={{ fontSize: '18px', color: 'rgba(17, 20, 17, 0.3)' }}>✦</span>
          </span>
        ))}
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.333%); }
        }
      `}</style>
    </div>
  );
};
