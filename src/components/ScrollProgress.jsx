import React from 'react';
import { motion, useScroll } from 'framer-motion';

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '3px',
        background: 'var(--accent-red)',
        transformOrigin: '0%',
        scaleX: scrollYProgress,
        zIndex: 10000,
        boxShadow: '0 0 10px rgba(255, 45, 85, 0.5)'
      }}
    />
  );
};

export default ScrollProgress;
