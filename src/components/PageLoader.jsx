import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import logo from '../assets/rare_fitness_logo.png';

const PageLoader = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time for resources
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100vh',
            backgroundColor: 'var(--bg-dark)',
            zIndex: 999999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'column'
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ 
              opacity: 1,
              scale: [0.9, 1.05, 1],
              textShadow: [
                "0 0 0px rgba(255, 45, 85, 0)", 
                "0 0 40px rgba(255, 45, 85, 0.6)", 
                "0 0 20px rgba(255, 45, 85, 0.3)"
              ]
            }}
            transition={{ 
              duration: 2, 
              ease: "easeOut",
              repeat: Infinity,
              repeatType: "reverse"
            }}
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(1.3rem, 7vw, 5rem)',
              fontWeight: 800,
              color: 'var(--text-primary)',
              letterSpacing: '0px',
              paddingInline: '10px',
              textAlign: 'center',
              width: '100%',
              maxWidth: '100vw',
              whiteSpace: 'nowrap'
            }}
          >
            <img src={logo} alt="Rare Fitness Logo" style={{ height: '80px', filter: 'drop-shadow(0 0 20px rgba(255, 45, 85, 0.6))' }} />
          </motion.div>
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 'min(200px, 50vw)', opacity: 1 }}
            transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
            style={{
              height: '2px',
              backgroundColor: 'var(--accent-red)',
              marginTop: '20px',
              boxShadow: '0 0 15px var(--neon-red-glow)',
              borderRadius: '2px'
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PageLoader;
