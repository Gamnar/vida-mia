'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { narrativeImages } from '@/data/content';

type TextPosition = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'center';

interface MemoryImage {
  id: string;
  src: string;
  text?: string;
  textPosition: TextPosition;
}

const MEMORY_IMAGES: MemoryImage[] = narrativeImages.map((img, i) => ({
  id: `memory-${i}`,
  src: img.src,
  text: img.text || undefined,
  textPosition: ['bottom-left', 'bottom-right', 'center'][i % 3] as TextPosition,
}));

export function MemoryScene({ onNext }: { onNext: () => void }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  // Ref para pre-cargar la siguiente imagen
  const nextImageRef = useRef<HTMLImageElement | undefined>(undefined);

  useEffect(() => {
    console.log('[MemoryScene] currentIndex:', currentIndex, 'image:', MEMORY_IMAGES[currentIndex]?.src);

    // Reset states when changing index
    setImageLoaded(false);
    setImageError(false);

    // Pre-cargar siguiente imagen
    const nextIndex = currentIndex + 1;
    if (nextIndex < MEMORY_IMAGES.length) {
      const img = new Image();
      img.src = MEMORY_IMAGES[nextIndex].src;
      nextImageRef.current = img;
    }
  }, [currentIndex]);

  const handleTap = () => {
    console.log('[MemoryScene] Tapped, currentIndex:', currentIndex, 'of', MEMORY_IMAGES.length);

    if (currentIndex < MEMORY_IMAGES.length - 1) {
      const newIndex = currentIndex + 1;
      console.log('[MemoryScene] Advancing to', newIndex);
      setCurrentIndex(newIndex);
    } else {
      console.log('[MemoryScene] Last image, calling onNext');
      onNext();
    }
  };

  const currentImage = MEMORY_IMAGES[currentIndex];

  // Manejo de carga de imagen
  const handleImageLoad = () => {
    console.log('[MemoryScene] Image loaded:', currentImage.src);
    setImageLoaded(true);
    setImageError(false);
  };

  const handleImageError = () => {
    console.error('[MemoryScene] Image failed to load:', currentImage.src);
    setImageError(true);
  };

  // Contenedor fullscreen
  const containerStyle = {
    position: 'fixed' as const,
    top: '0',
    left: '0',
    right: '0',
    bottom: '0',
    width: '100vw',
    height: '100vh',
    cursor: 'pointer' as const,
    background: '#000000',
  };

  const imageContainerStyle = {
    position: 'absolute' as const,
    top: '0',
    left: '0',
    right: '0',
    bottom: '0',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#000000',
  };

  return (
    <div style={containerStyle} onClick={handleTap}>
      <div style={imageContainerStyle}>
        {/* Imagen centrada con contain para mostrarla completa */}
        <motion.img
          key={currentIndex}
          src={currentImage.src}
          alt=""
          style={{
            maxWidth: '100%',
            maxHeight: '100%',
            width: 'auto',
            height: 'auto',
            objectFit: 'contain',
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          onLoad={handleImageLoad}
          onError={handleImageError}
        />

        {/* Indicador de carga */}
        {!imageLoaded && !imageError && (
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            color: '#71717a',
            fontSize: '14px',
          }}>
            Cargando...
          </div>
        )}

        {/* Error */}
        {imageError && (
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            color: '#ef4444',
            fontSize: '14px',
            textAlign: 'center',
          }}>
            Error cargando imagen
            <br />
            <span style={{ fontSize: '12px', color: '#71717a' }}>
              {currentImage.src}
            </span>
          </div>
        )}

        {/* Texto overlay */}
        {imageLoaded && currentImage.text && (
          <motion.div
            style={{
              position: 'absolute',
              padding: '24px',
              maxWidth: '350px',
              ...(currentImage.textPosition === 'top-left' && { top: '48px', left: '24px' }),
              ...(currentImage.textPosition === 'top-right' && { top: '48px', right: '24px' }),
              ...(currentImage.textPosition === 'bottom-left' && { bottom: '48px', left: '24px' }),
              ...(currentImage.textPosition === 'bottom-right' && { bottom: '48px', right: '24px' }),
              ...(currentImage.textPosition === 'center' && {
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
              }),
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.85 }}
            transition={{ delay: 0.3, duration: 1 }}
          >
            <p style={{
              fontSize: 'clamp(0.9rem, 2.5vw, 1.1rem)',
              fontFamily: 'serif',
              color: '#f4f4f5',
              textShadow: '0 1px 3px rgba(0,0,0,0.5)',
            }}>
              {currentImage.text}
            </p>
          </motion.div>
        )}
      </div>

      {/* Contador - siempre visible */}
      <div style={{
        position: 'absolute',
        bottom: '24px',
        left: '50%',
        transform: 'translateX(-50%)',
        color: '#52525b',
        fontSize: '13px',
        fontFamily: 'sans-serif',
        background: 'rgba(0,0,0,0.3)',
        padding: '4px 12px',
        borderRadius: '12px',
      }}>
        {currentIndex + 1} / {MEMORY_IMAGES.length}
      </div>
    </div>
  );
}
