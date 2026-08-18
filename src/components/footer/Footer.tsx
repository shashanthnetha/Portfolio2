import React, { useState } from 'react';
import { ArrowUp, Copy, Check, Github, Linkedin, Mail } from 'lucide-react';
import confetti from 'canvas-confetti';

interface FooterProps {
  onScrollToTop: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onScrollToTop }) => {
  const [copied, setCopied] = useState(false);
  const email = 'shashanthnetha2@gmail.com';

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.85 },
      colors: ['#e9a05a', '#fdf1e1', '#79b7dd'],
    });
    setTimeout(() => setCopied(false), 2400);
  };

  const handleOpenMail = () => {
    const mailtoUrl = `mailto:${email}?subject=${encodeURIComponent("Let's build something remarkable — Shashanth Netha")}`;
    window.location.href = mailtoUrl;
  };

  return (
    <footer
      style={{
        backgroundColor: '#0b1110',
        color: '#fdf1e1',
        padding: '100px 32px 60px',
        position: 'relative',
        overflow: 'hidden',
      }}
      role="contentinfo"
    >
      <div style={{ maxWidth: '1100px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        {/* Main CTA */}
        <div style={{ textAlign: 'center', marginBottom: '80px' }}>
          <span className="panel-kicker">LET'S INVENT TOGETHER</span>

          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.6rem, 5.8vw, 4.8rem)',
              fontWeight: 500,
              lineHeight: 1.05,
              letterSpacing: '-0.03em',
              margin: '0 auto 24px',
              maxWidth: '850px',
            }}
          >
            Have an ambitious project in mind? Let's build something remarkable.
          </h2>

          <p
            style={{
              fontSize: '1.2rem',
              color: 'rgba(253, 241, 225, 0.82)',
              maxWidth: '580px',
              margin: '0 auto 36px',
              lineHeight: 1.5,
            }}
          >
            Open to high-impact engineering opportunities, innovative AI ventures, and research collaborations.
          </p>

          {/* Action Buttons */}
          <div style={{ display: 'inline-flex', flexWrap: 'wrap', justifyContent: 'center', gap: '16px' }}>
            <button
              onClick={handleCopyEmail}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                padding: '16px 36px',
                borderRadius: '999px',
                backgroundColor: '#fdf1e1',
                color: '#111411',
                fontSize: '15px',
                fontWeight: 700,
                boxShadow: '0 16px 40px rgba(0, 0, 0, 0.3)',
                cursor: 'pointer',
                border: 'none',
                transition: 'transform 0.2s ease',
              }}
            >
              {copied ? <Check size={18} /> : <Copy size={18} />}
              <span>{copied ? 'Email Copied!' : email}</span>
            </button>

            <a
              href={`mailto:${email}?subject=${encodeURIComponent("Let's build something remarkable — Shashanth Netha")}`}
              onClick={handleOpenMail}
              target="_blank"
              rel="noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                padding: '16px 32px',
                borderRadius: '999px',
                backgroundColor: 'rgba(253, 241, 225, 0.1)',
                color: '#fdf1e1',
                border: '1px solid rgba(253, 241, 225, 0.4)',
                fontSize: '15px',
                fontWeight: 600,
                textDecoration: 'none',
                cursor: 'pointer',
                transition: 'transform 0.2s ease',
              }}
            >
              <Mail size={18} />
              <span>Open Mail Client ↗</span>
            </a>
          </div>
        </div>

        {/* Bottom Details Row */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '24px',
            paddingTop: '40px',
            borderTop: '1px solid rgba(253, 241, 225, 0.15)',
          }}
        >
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '20px', fontWeight: 500, marginBottom: '6px' }}>
              Shashanth Netha
            </div>
            <p style={{ margin: 0, fontSize: '13px', color: 'rgba(253, 241, 225, 0.55)' }}>
              © {new Date().getFullYear()} · Hyderabad, India · Crafted with React, Three.js & Framer Motion
            </p>
          </div>

          {/* Social Links */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <a
              href="https://github.com/shashanthnetha"
              target="_blank"
              rel="noreferrer"
              style={{ color: '#fdf1e1', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '14px', textDecoration: 'none' }}
              aria-label="GitHub Profile"
            >
              <Github size={18} />
              <span>GitHub</span>
            </a>

            <a
              href="https://www.linkedin.com/in/shashanth-pittala/"
              target="_blank"
              rel="noreferrer"
              style={{ color: '#fdf1e1', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '14px', textDecoration: 'none' }}
              aria-label="LinkedIn Profile"
            >
              <Linkedin size={18} />
              <span>LinkedIn</span>
            </a>

            {/* Back to Top */}
            <button
              onClick={onScrollToTop}
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                backgroundColor: 'rgba(253, 241, 225, 0.1)',
                border: '1px solid rgba(253, 241, 225, 0.3)',
                color: '#fdf1e1',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginLeft: '12px',
                cursor: 'pointer',
                transition: 'transform 0.2s ease',
              }}
              aria-label="Scroll to top"
            >
              <ArrowUp size={18} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
