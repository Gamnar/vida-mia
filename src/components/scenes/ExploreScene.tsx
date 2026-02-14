'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { explorationImages } from '@/data/content';

interface ExploreImage {
  id: string;
  src: string;
  text?: string;
}

const EXPLORE_IMAGES: ExploreImage[] = explorationImages.map((src, i) => ({
  id: `explore-${i}`,
  src,
  text: i < 5 ? [`Pequeño detalles ${i + 1}`, `Sus ojos`, `Las manos`, `Ese día`, `Para siempre`][i] : undefined,
}));

export function ExploreScene() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    console.log('[ExploreScene] Mounted, currentIndex:', currentIndex);
    setImageLoaded(false);
  }, [currentIndex]);

  const handleTap = () => {
    console.log('[ExploreScene] Tapped, currentIndex:', currentIndex, 'of', EXPLORE_IMAGES.length);

    if (currentIndex < EXPLORE_IMAGES.length - 1) {
      const newIndex = currentIndex + 1;
      console.log('[ExploreScene] Advancing to', newIndex);
      setCurrentIndex(newIndex);
    } else {
      console.log('[ExploreScene] Last image reached');
    }
  };

  const currentImage = EXPLORE_IMAGES[currentIndex];

  const handleImageLoad = () => {
    console.log('[ExploreScene] Image loaded:', currentImage.src);
    setImageLoaded(true);
  };

  const handleImageError = () => {
    console.error('[ExploreScene] Image failed to load:', currentImage.src);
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
        {/* Imagen centrada con contain */}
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
          transition={{ duration: 0.5 }}
          onLoad={handleImageLoad}
          onError={handleImageError}
        />

        {/* Indicador de carga */}
        {!imageLoaded && (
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

        {/* Texto overlay */}
        {imageLoaded && currentImage.text && (
          <motion.div
            style={{
              position: 'absolute',
              bottom: '48px',
              left: '24px',
              right: '24px',
              padding: '16px',
              backgroundColor: 'rgba(0, 0, 0, 0.4)',
              backdropFilter: 'blur(4px)',
            }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 0.85, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <p style={{
              fontSize: '0.875rem',
              fontFamily: 'serif',
              color: '#f4f4f5',
            }}>
              {currentImage.text}
            </p>
          </motion.div>
        )}
      </div>

      {/* Contador */}
      <div style={{
        position: 'absolute',
        top: '24px',
        right: '24px',
        color: '#52525b',
        fontSize: '13px',
        fontFamily: 'sans-serif',
        background: 'rgba(0,0,0,0.3)',
        padding: '4px 12px',
        borderRadius: '12px',
      }}>
        {currentIndex + 1} / {EXPLORE_IMAGES.length}
      </div>

      {/* Botón secreto en la última imagen */}
      {currentIndex === EXPLORE_IMAGES.length - 1 && (
        <motion.div
          style={{
            position: 'absolute',
            bottom: '16px',
            right: '16px',
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
            cursor: 'pointer' as const,
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.2 }}
          whileHover={{ opacity: 0.4 }}
          onClick={(e) => {
            e.stopPropagation();
            console.log('[ExploreScene] Boton secreto activado');
          }}
        />
      )}
    </div>
  );
}
