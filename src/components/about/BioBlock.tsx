import React from 'react';
import { Award, Brain, Rocket, ShieldCheck, Github, Linkedin, ExternalLink } from 'lucide-react';

export const BioBlock: React.FC = () => {
  return (
    <section
      id="about-deep"
      style={{
        padding: '120px 32px 80px',
        maxWidth: '1280px',
        margin: '0 auto',
        position: 'relative',
      }}
      aria-label="About Shashanth Netha Background and Philosophy"
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: '56px',
          alignItems: 'start',
        }}
      >
        {/* Left Column: Narrative */}
        <div>
          <span className="panel-kicker" style={{ display: 'inline-block', marginBottom: '14px' }}>
            CREATIVE TECHNOLOGIST & AI
          </span>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.4rem, 4.2vw, 3.8rem)',
              fontWeight: 500,
              lineHeight: 1.08,
              letterSpacing: '-0.03em',
              margin: '0 0 24px',
              color: '#fdf1e1',
            }}
          >
            Engineering software with high craftsmanship & AI depth.
          </h2>
          <p
            style={{
              fontSize: '1.15rem',
              lineHeight: 1.6,
              color: 'rgba(253, 241, 225, 0.86)',
              marginBottom: '20px',
            }}
          >
            I’m Shashanth Netha (Pittala) — B.Tech in Artificial Intelligence & Machine Learning at CMRCET Hyderabad, and an intensive NxtWave CCBP 4.0 Fellow.
          </p>
          <p
            style={{
              fontSize: '1.05rem',
              lineHeight: 1.6,
              color: 'rgba(253, 241, 225, 0.72)',
              marginBottom: '32px',
            }}
          >
            Awarded <strong>1st Prize at the IIT Hyderabad Hackathon</strong> for building AgriSense AI — an autonomous multi-agent crop disease diagnosis system combining multimodal vision with vernacular audio synthesis. I bridge deep AI capability with fluid, human-centric design.
          </p>

          {/* Action Links */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}>
            <a
              href="https://github.com/shashanthnetha"
              target="_blank"
              rel="noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '12px 24px',
                borderRadius: '999px',
                backgroundColor: '#fdf1e1',
                color: '#111411',
                fontWeight: 700,
                fontSize: '14px',
                textDecoration: 'none',
                boxShadow: '0 12px 30px rgba(0, 0, 0, 0.25)',
                transition: 'transform 0.2s ease',
              }}
            >
              <Github size={16} />
              <span>Explore GitHub</span>
              <ExternalLink size={12} />
            </a>

            <a
              href="https://www.linkedin.com/in/shashanth-pittala/"
              target="_blank"
              rel="noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '12px 24px',
                borderRadius: '999px',
                backgroundColor: 'rgba(253, 241, 225, 0.1)',
                color: '#fdf1e1',
                border: '1px solid rgba(253, 241, 225, 0.3)',
                fontWeight: 600,
                fontSize: '14px',
                textDecoration: 'none',
                transition: 'transform 0.2s ease',
              }}
            >
              <Linkedin size={16} />
              <span>LinkedIn Profile ↗</span>
            </a>
          </div>
        </div>

        {/* Right Column: 4 Highlight Cards in Warm Bone Palette */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px' }}>
          <div
            style={{
              padding: '28px',
              borderRadius: '24px',
              backgroundColor: '#fdf1e1',
              color: '#111411',
              boxShadow: '0 18px 45px rgba(0, 0, 0, 0.22)',
            }}
          >
            <div style={{ color: '#d77650', marginBottom: '14px' }}>
              <Award size={30} />
            </div>
            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.25rem', fontWeight: 800, margin: '0 0 8px' }}>
              1st Prize @ IITH
            </h3>
            <p style={{ fontSize: '0.92rem', color: '#161d19', lineHeight: 1.45, margin: 0 }}>
              Pioneered AgriSense AI: multi-agent multimodal crop disease diagnosis with regional vernacular audio.
            </p>
          </div>

          <div
            style={{
              padding: '28px',
              borderRadius: '24px',
              backgroundColor: '#fdf1e1',
              color: '#111411',
              boxShadow: '0 18px 45px rgba(0, 0, 0, 0.22)',
            }}
          >
            <div style={{ color: '#3a6e8e', marginBottom: '14px' }}>
              <Brain size={30} />
            </div>
            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.25rem', fontWeight: 800, margin: '0 0 8px' }}>
              Multimodal AI & RAG
            </h3>
            <p style={{ fontSize: '0.92rem', color: '#161d19', lineHeight: 1.45, margin: 0 }}>
              Specialized in Gemini 2.0 Flash Vision, LangChain vector retrieval, ChromaDB, and Pydantic schemas.
            </p>
          </div>

          <div
            style={{
              padding: '28px',
              borderRadius: '24px',
              backgroundColor: '#fdf1e1',
              color: '#111411',
              boxShadow: '0 18px 45px rgba(0, 0, 0, 0.22)',
            }}
          >
            <div style={{ color: '#2d7a52', marginBottom: '14px' }}>
              <Rocket size={30} />
            </div>
            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.25rem', fontWeight: 800, margin: '0 0 8px' }}>
              Android & Mobile
            </h3>
            <p style={{ fontSize: '0.92rem', color: '#161d19', lineHeight: 1.45, margin: 0 }}>
              Native Android engineering with Kotlin, Jetpack Compose, CameraX edge vision, and haptics.
            </p>
          </div>

          <div
            style={{
              padding: '28px',
              borderRadius: '24px',
              backgroundColor: '#fdf1e1',
              color: '#111411',
              boxShadow: '0 18px 45px rgba(0, 0, 0, 0.22)',
            }}
          >
            <div style={{ color: '#6d429a', marginBottom: '14px' }}>
              <ShieldCheck size={30} />
            </div>
            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.25rem', fontWeight: 800, margin: '0 0 8px' }}>
              Full-Stack & Systems
            </h3>
            <p style={{ fontSize: '0.92rem', color: '#161d19', lineHeight: 1.45, margin: 0 }}>
              Production web applications built with Next.js 14, TypeScript, FastAPI, PostgreSQL, and WebGL.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
