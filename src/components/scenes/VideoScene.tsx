'use client';

import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { projectConfig } from '@/data/content';

export function VideoScene({ onNext }: { onNext: () => void }) {
  const [hasEnded, setHasEnded] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [showPlayButton, setShowPlayButton] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    console.log('[VideoScene] Mounted, hasVideo:', projectConfig.hasVideo);

    // Verificar que el video existe
    if (projectConfig.videoUrl) {
      fetch(projectConfig.videoUrl)
        .then(res => {
          console.log('[VideoScene] Video check:', res.status, res.ok);
          if (!res.ok) {
            console.error('[VideoScene] Video file not found:', projectConfig.videoUrl);
          }
        })
        .catch(err => {
          console.error('[VideoScene] Video check failed:', err);
        });
    }
  }, []);

  const handlePlay = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    console.log('[VideoScene] Play button clicked, hasStarted:', hasStarted);

    const video = videoRef.current;
    if (!video) {
      console.error('[VideoScene] Video ref is null!');
      return;
    }

    console.log('[VideoScene] Calling video.play()');
    video.play().then(() => {
      console.log('[VideoScene] Video playing successfully');
      setHasStarted(true);
      setShowPlayButton(false);
    }).catch(err => {
      console.error('[VideoScene] Error al reproducir video:', err);
    });
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleEnded = () => {
      console.log('[VideoScene] Video ended, calling onNext in 3s');
      setHasEnded(true);
      setTimeout(() => {
        console.log('[VideoScene] Calling onNext()');
        onNext();
      }, 3000);
    };

    const handlePlayAttempt = () => {
      console.log('[VideoScene] Video play event fired');
      setHasStarted(true);
      setShowPlayButton(false);
    };

    video.addEventListener('ended', handleEnded);
    video.addEventListener('play', handlePlayAttempt);

    return () => {
      video.removeEventListener('ended', handleEnded);
      video.removeEventListener('play', handlePlayAttempt);
    };
  }, [onNext]);

  if (!projectConfig.hasVideo) {
    return <FallbackScene onNext={onNext} />;
  }

  // Contenedor fullscreen
  const containerStyle = {
    position: 'fixed' as const,
    top: '0',
    left: '0',
    right: '0',
    bottom: '0',
    width: '100%',
    height: '100%',
    background: '#000000',
  };

  return (
    <div style={containerStyle}>
      {/* Botón de reproducción - centrado */}
      {showPlayButton && (
        <div style={{
          position: 'absolute',
          top: '0',
          left: '0',
          right: '0',
          bottom: '0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '32px',
          backgroundColor: 'rgba(0, 0, 0, 0.6)',
          zIndex: 100,
          cursor: 'pointer',
        }} onClick={handlePlay}>
          <motion.button
            style={{
              padding: '20px 48px',
              fontSize: '1.25rem',
              fontFamily: 'serif',
              color: '#f4f4f5',
              background: 'transparent',
              border: '2px solid rgba(100, 100, 100, 0.5)',
              cursor: 'pointer',
              borderRadius: '4px',
            }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            whileHover={{ scale: 1.05, borderColor: 'rgba(150, 150, 150, 0.8)' }}
            whileTap={{ scale: 0.95 }}
          >
            Reproducir
          </motion.button>
        </div>
      )}

      {/* Video */}
      <video
        ref={videoRef}
        style={{
          position: 'absolute',
          top: '0',
          left: '0',
          width: '100%',
          height: '100%',
          objectFit: 'contain',
          backgroundColor: '#000',
        }}
        playsInline
        controls={hasStarted}
      >
        <source src={projectConfig.videoUrl} type="video/mp4" />
        Tu navegador no soporta video.
      </video>

      {/* Mensaje después del video */}
      {hasEnded && (
        <motion.div
          style={{
            position: 'absolute',
            top: '0',
            left: '0',
            right: '0',
            bottom: '0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '32px',
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2 }}
        >
          <p style={{
            fontSize: 'clamp(1rem, 3vw, 1.25rem)',
            fontFamily: 'serif',
            color: '#f4f4f5',
            textAlign: 'center',
            lineHeight: '1.8',
          }}>
            Esto no es perfecto.
            <br />
            Es real.
            <br />
            Y es nuestro.
          </p>
        </motion.div>
      )}
    </div>
  );
}

function FallbackScene({ onNext }: { onNext: () => void }) {
  const [imageIndex, setImageIndex] = useState(0);
  const fallbackImages = projectConfig.fallbackImages || [];

  useEffect(() => {
    console.log('[FallbackScene] Image index:', imageIndex);
    const timer = setTimeout(() => {
      if (imageIndex < fallbackImages.length - 1) {
        setImageIndex(prev => prev + 1);
      } else {
        console.log('[FallbackScene] Last image, calling onNext');
        onNext();
      }
    }, 2500);

    return () => clearTimeout(timer);
  }, [imageIndex, fallbackImages.length, onNext]);

  const containerStyle = {
    position: 'fixed' as const,
    top: '0',
    left: '0',
    right: '0',
    bottom: '0',
    width: '100%',
    height: '100%',
    background: '#000000',
  };

  return (
    <div style={containerStyle}>
      <motion.img
        key={imageIndex}
        src={fallbackImages[imageIndex]}
        alt=""
        style={{
          position: 'absolute',
          top: '0',
          left: '0',
          width: '100%',
          height: '100%',
          objectFit: 'contain',
        }}
        initial={{ opacity: 0, scale: 1.02 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
      />
    </div>
  );
}
