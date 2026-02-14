'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAudio } from '@/context/AudioContextProvider';
import { useSceneManager } from '@/hooks/useSceneManager';

export function FinalScene({ onEnterExplore }: { onEnterExplore: () => void }) {
  const [showButton, setShowButton] = useState(false);
  const [showExploreButton, setShowExploreButton] = useState(false);
  const { state: audioState } = useAudio();
  const { enterExploreMode } = useSceneManager();

  useEffect(() => {
    console.log('[FinalScene] voicePlayed changed:', audioState.voicePlayed, 'enabled:', audioState.enabled);

    // Si la voz se reprodujo, mostrar botones con delay
    if (audioState.voicePlayed) {
      console.log('[FinalScene] Showing buttons in 1s and 3s');
      const t1 = setTimeout(() => {
        console.log('[FinalScene] Showing "Quedate" button');
        setShowButton(true);
      }, 1000);

      const t2 = setTimeout(() => {
        console.log('[FinalScene] Showing "Hay mas..." button');
        setShowExploreButton(true);
      }, 3000);

      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
      };
    }

    // Fallback: si después de 5 segundos no hay voz, mostrar botones de todos modos
    const fallbackTimer = setTimeout(() => {
      console.log('[FinalScene] Fallback triggered - showing buttons without voice');
      if (!showButton && !showExploreButton) {
        setShowButton(true);
        setTimeout(() => setShowExploreButton(true), 2000);
      }
    }, 5000);

    return () => clearTimeout(fallbackTimer);
  }, [audioState.voicePlayed, audioState.enabled, showButton, showExploreButton]);

  const handleStay = () => {
    console.log('[FinalScene] handleStay clicked');
    onEnterExplore();
  };

  const containerStyle = {
    width: '100%',
    maxWidth: '450px',
    padding: '32px',
    textAlign: 'center' as const,
    display: 'flex',
    flexDirection: 'column' as const,
    alignItems: 'center',
  };

  const textStyle = {
    fontSize: 'clamp(1.125rem, 3vw, 1.25rem)',
    fontFamily: 'serif',
    color: '#f5f5f0',
    marginBottom: '48px',
  };

  const buttonStyle = {
    padding: '12px 32px',
    fontSize: '1rem',
    fontFamily: 'serif',
    color: '#f5f5f0',
    background: 'transparent',
    border: '1px solid rgba(63, 63, 63, 0.5)',
    cursor: 'pointer',
  };

  const linkStyle = {
    marginTop: '24px',
    fontSize: '0.875rem',
    fontFamily: 'sans-serif',
    color: '#71717a',
    background: 'transparent',
    border: 'none',
    cursor: 'pointer',
  };

  return (
    <div style={containerStyle}>
      <motion.p
        style={textStyle}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
      >
        Siempre voy a estar aqui.
      </motion.p>

      {showButton && (
        <motion.button
          style={buttonStyle}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
          onClick={handleStay}
        >
          Quedate
        </motion.button>
      )}

      {showExploreButton && (
        <motion.button
          style={linkStyle}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          onClick={() => {
            console.log('[FinalScene] Hay mas clicked');
            enterExploreMode();
            onEnterExplore();
          }}
        >
          Hay mas...
        </motion.button>
      )}
    </div>
  );
}
