import React from 'react';
import { MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const FloatingWhatsApp = () => {
  return (
    <motion.a
      href="https://wa.me/9109849855147"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0 }}
      animate={{ scale: 1, y: [0, -15, 0] }}
      transition={{ 
        scale: { duration: 0.5, ease: "easeOut" },
        y: { duration: 2, repeat: Infinity, ease: "easeInOut" } 
      }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      style={{
        position: 'fixed',
        bottom: 'clamp(10px, 3vw, 30px)',
        right: 'clamp(10px, 3vw, 30px)',
        width: 'clamp(35px, 8vw, 60px)',
        height: 'clamp(35px, 8vw, 60px)',
        backgroundColor: '#25D366',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        boxShadow: '0 0 20px rgba(37, 211, 102, 0.4)',
        zIndex: 9999,
        cursor: 'pointer'
      }}
    >
      <MessageCircle size={32} />
    </motion.a>
  );
};

export default FloatingWhatsApp;
