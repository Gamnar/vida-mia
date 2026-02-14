'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { introTexts } from '@/data/scenes';
import { useAudio } from '@/context/AudioContextProvider';
import { useAudioManager } from '@/hooks/useAudioManager';

export function IntroScene({ onNext }: { onNext: () => void }) {
  const [textIndex, setTextIndex] = useState(0);
  const [showButton, setShowButton] = useState(false);
  const { enableAudio } = useAudio();
  const { enabled } = useAudioManager('intro');

  useEffect(() => {
    console.log('[IntroScene] Mounted, textIndex:', textIndex);
    if (textIndex === 0) {
      const t2 = setTimeout(() => {
        setTextIndex(1);
      }, 3000);
      return () => clearTimeout(t2);
    }

    if (textIndex === 1) {
      const t2 = setTimeout(() => {
        setShowButton(true);
      }, 3000);
      return () => clearTimeout(t2);
    }
  }, [textIndex]);

  const handleTap = async () => {
    console.log('[IntroScene] Screen tapped, showButton:', showButton);
    if (showButton) {
      if (!enabled) {
        console.log('[IntroScene] Enabling audio...');
        await enableAudio();
      }
      console.log('[IntroScene] Calling onNext()');
      onNext();
    }
  };

  const containerStyle = {
    width: '100%',
    maxWidth: '800px',
    padding: '24px',
    textAlign: 'center' as const,
  };

  const textStyle = {
    fontSize: 'clamp(1.25rem, 4vw, 2.5rem)',
    fontFamily: 'serif',
    color: '#f5f5f0',
    lineHeight: '1.6',
  };

  const buttonStyle = {
    marginTop: '64px',
    padding: '16px 40px',
    fontSize: 'clamp(1.125rem, 3vw, 1.25rem)',
    fontFamily: 'serif',
    color: '#f5f5f0',
    background: 'transparent',
    border: '1px solid rgba(63, 63, 63, 0.5)',
    cursor: 'pointer',
  };

  return (
    <div style={containerStyle} onClick={handleTap}>
      {textIndex === 0 && (
        <motion.p
          style={textStyle}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2, ease: 'easeOut' }}
        >
          {introTexts[0]}
        </motion.p>
      )}

      {textIndex === 1 && (
        <motion.p
          style={textStyle}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2, ease: 'easeOut' }}
        >
          {introTexts[1]}
        </motion.p>
      )}

      {showButton && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1.5 }}
        >
          <button style={buttonStyle}>
            Respira conmigo
          </button>
        </motion.div>
      )}
    </div>
  );
}
