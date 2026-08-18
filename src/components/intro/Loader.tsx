import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useUIStore } from '../../store/ui';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const TARGET_TEXT = 'SHASHANTH';
const GLYPHS = 'アイウエオカキクケコサシスセソタチツテト0123456789ABCDEF$#*&';

export const Loader: React.FC = () => {
  const [complete, setComplete] = useState(false);
  const [displayText, setDisplayText] = useState<string[]>(Array(TARGET_TEXT.length).fill(''));
  const setAppReady = useUIStore((state) => state.setAppReady);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayText(TARGET_TEXT.split(''));
      setTimeout(() => {
        setComplete(true);
        setAppReady(true);
      }, 300);
      return;
    }

    let frame = 0;
    const totalFrames = 38;
    const resolvedCount = Array(TARGET_TEXT.length).fill(false);

    const interval = setInterval(() => {
      frame++;
      const progress = frame / totalFrames;

      const current = TARGET_TEXT.split('').map((char, index) => {
        const threshold = (index + 0.5) / TARGET_TEXT.length;
        if (progress >= threshold) {
          resolvedCount[index] = true;
          return char;
        }
        return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      });

      setDisplayText(current);

      if (frame >= totalFrames) {
        clearInterval(interval);
        setDisplayText(TARGET_TEXT.split(''));
        setTimeout(() => {
          setComplete(true);
          setTimeout(() => {
            setAppReady(true);
          }, 700);
        }, 350);
      }
    }, 38);

    return () => clearInterval(interval);
  }, [prefersReducedMotion, setAppReady]);

  return (
    <AnimatePresence>
      {!complete && (
        <motion.div
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-[#0b1110] text-[#fbf3e3]"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 10000,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#0b1110',
            color: '#fbf3e3',
          }}
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.05,
            filter: 'blur(10px)',
            transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
          }}
        >
          {/* Subtle background ambient pulse */}
          <div
            style={{
              position: 'absolute',
              width: '400px',
              height: '400px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(233, 160, 90, 0.15) 0%, transparent 70%)',
              filter: 'blur(40px)',
              pointerEvents: 'none',
            }}
          />

          <div style={{ textAlign: 'center', zIndex: 1 }}>
            <p
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                letterSpacing: '0.3em',
                color: 'var(--accent)',
                textTransform: 'uppercase',
                marginBottom: '18px',
              }}
            >
              INITIALIZING EXPERIENCES
            </p>

            <h1
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2.8rem, 8vw, 6.5rem)',
                fontWeight: 500,
                letterSpacing: '-0.04em',
                lineHeight: 1,
                display: 'flex',
                gap: '0.05em',
                justifyContent: 'center',
              }}
            >
              {displayText.map((char, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={{
                    display: 'inline-block',
                    color: char === TARGET_TEXT[index] ? '#fbf3e3' : '#e9a05a',
                    fontFamily: char === TARGET_TEXT[index] ? 'var(--font-display)' : 'var(--font-mono)',
                  }}
                >
                  {char || '·'}
                </motion.span>
              ))}
            </h1>

            <div
              style={{
                marginTop: '32px',
                width: '180px',
                height: '2px',
                background: 'rgba(251, 243, 227, 0.15)',
                borderRadius: '2px',
                overflow: 'hidden',
                margin: '32px auto 0',
              }}
            >
              <motion.div
                style={{
                  height: '100%',
                  background: 'var(--accent)',
                }}
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 1.4, ease: 'easeInOut' }}
              />
            </div>

            <p
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.65rem',
                letterSpacing: '0.15em',
                color: 'var(--paper-muted)',
                textTransform: 'uppercase',
                marginTop: '16px',
              }}
            >
              CREATIVE TECHNOLOGIST & AI
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
