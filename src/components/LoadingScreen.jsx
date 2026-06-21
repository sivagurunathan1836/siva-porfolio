import React from 'react';
import { motion } from 'framer-motion';

const LoadingScreen = () => {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{
        position: 'fixed', inset: 0,
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        backgroundColor: '#020617', zIndex: 9999,
        gap: '24px'
      }}
    >
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ duration: 0.6, type: 'spring' }}
        style={{
          width: 80, height: 80,
          background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
          borderRadius: 20,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 36, fontWeight: 800, color: 'white',
          fontFamily: "'Fira Code', monospace"
        }}
      >
        S
      </motion.div>
      <div className="loader-ring" />
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        style={{ color: '#94a3b8', fontSize: 14, fontFamily: "'Fira Code', monospace" }}
      >
        Initializing portfolio...
      </motion.p>
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: 200 }}
        transition={{ duration: 1.8, ease: 'easeInOut' }}
        style={{
          height: 2,
          background: 'linear-gradient(90deg, #6366f1, #8b5cf6, #06b6d4)',
          borderRadius: 100
        }}
      />
    </motion.div>
  );
};

export default LoadingScreen;
