'use client';

import { motion } from 'framer-motion';

interface MenuSceneProps {
  onStartGuided: () => void;
  onStartExplore: () => void;
}

export function MenuScene({ onStartGuided, onStartExplore }: MenuSceneProps) {
  const containerStyle = {
    width: '100%',
    maxWidth: '400px',
    padding: '24px',
    textAlign: 'center' as const,
    display: 'flex',
    flexDirection: 'column' as const,
    alignItems: 'center',
  };

  const titleStyle = {
    fontSize: 'clamp(2rem, 8vw, 3rem)',
    fontFamily: 'serif',
    color: '#f5f5f0',
    marginBottom: '64px',
    fontWeight: 'normal',
  };

  const buttonStyle = {
    width: '100%',
    maxWidth: '280px',
    padding: '16px 32px',
    marginBottom: '24px',
    fontSize: '1.125rem',
    fontFamily: 'serif',
    color: '#f5f5f0',
    background: 'transparent',
    border: '1px solid rgba(63, 63, 63, 0.5)',
    cursor: 'pointer',
    transition: 'all 0.2s',
  };

  const secondaryButtonStyle = {
    ...buttonStyle,
    marginBottom: '0',
    color: '#a1a1aa',
    border: '1px solid rgba(39, 39, 42, 0.5)',
  };

  return (
    <div style={containerStyle}>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, ease: 'easeOut' }}
        style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}
      >
        <motion.h1
          style={titleStyle}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1.5, ease: 'easeOut' }}
        >
          Vida Mia
        </motion.h1>

        <motion.button
          style={buttonStyle}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={(e) => {
            console.log('[MenuScene] Click en Respirar conmigo');
            onStartGuided();
          }}
        >
          Respirar conmigo
        </motion.button>

        <motion.button
          style={secondaryButtonStyle}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={(e) => {
            console.log('[MenuScene] Click en Explorar recuerdos');
            onStartExplore();
          }}
        >
          Explorar recuerdos
        </motion.button>
      </motion.div>
    </div>
  );
}
