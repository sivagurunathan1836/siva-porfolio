import React from 'react';
import { motion } from 'framer-motion';
import { FiSun, FiMoon } from 'react-icons/fi';

const ThemeToggle = ({ theme, toggleTheme }) => (
  <motion.button
    initial={{ opacity: 0, scale: 0 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ delay: 0.5 }}
    onClick={toggleTheme}
    whileHover={{ scale: 1.1 }}
    whileTap={{ scale: 0.9 }}
    title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
    style={{
      position: 'fixed', bottom: 28, right: 28, zIndex: 200,
      width: 48, height: 48,
      borderRadius: '50%',
      background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
      border: 'none',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      color: 'white', fontSize: 20, cursor: 'pointer',
      boxShadow: '0 8px 24px rgba(99,102,241,0.4)'
    }}
  >
    {theme === 'dark' ? <FiSun /> : <FiMoon />}
  </motion.button>
);

export default ThemeToggle;
