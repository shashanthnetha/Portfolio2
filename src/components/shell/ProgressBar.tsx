import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export const ProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 400,
    damping: 35,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '3px',
        background: 'linear-gradient(90deg, #e9a05a, #d77650)',
        transformOrigin: '0%',
        scaleX,
        zIndex: 1000,
        boxShadow: '0 0 16px rgba(233, 160, 90, 0.7)',
        pointerEvents: 'none',
      }}
    />
  );
};
