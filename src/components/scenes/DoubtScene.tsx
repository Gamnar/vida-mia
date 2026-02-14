'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { doubtTexts } from '@/data/scenes';

export function DoubtScene({ onNext }: { onNext: () => void }) {
  const [textIndex, setTextIndex] = useState(0);

  useEffect(() => {
    console.log('[DoubtScene] textIndex:', textIndex);
    const timer = setTimeout(() => {
      if (textIndex < doubtTexts.length - 1) {
        setTextIndex(prev => prev + 1);
      } else {
        console.log('[DoubtScene] Last text, calling onNext in 2s');
        setTimeout(() => {
          onNext();
        }, 2000);
      }
    }, textIndex === 2 ? 3000 : 3500);

    return () => clearTimeout(timer);
  }, [textIndex, onNext]);

  const containerStyle = {
    width: '100%',
    maxWidth: '450px',
    padding: '32px',
    textAlign: 'center' as const,
  };

  const textStyle = {
    fontSize: 'clamp(1.25rem, 4vw, 1.5rem)',
    fontFamily: 'serif',
    color: '#f5f5f0',
  };

  return (
    <div style={containerStyle}>
      <AnimatePresence mode="wait">
        <motion.p
          key={textIndex}
          style={textStyle}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
        >
          {doubtTexts[textIndex]}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}
