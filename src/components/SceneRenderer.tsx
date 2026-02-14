'use client';

import { useEffect } from 'react';
import { IntroScene } from './scenes/IntroScene';
import { MemoryScene } from './scenes/MemoryScene';
import { DoubtScene } from './scenes/DoubtScene';
import { VideoScene } from './scenes/VideoScene';
import { FinalScene } from './scenes/FinalScene';
import { ExploreScene } from './scenes/ExploreScene';
import { MenuScene } from './scenes/MenuScene';
import { useSceneManager } from '@/hooks/useSceneManager';

// Contenedor para escenas de texto (centradas)
const TEXT_CONTAINER_STYLE = {
  position: 'fixed' as const,
  top: '0',
  left: '0',
  right: '0',
  bottom: '0',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: '#000000',
  overflow: 'hidden',
};

// Contenedor para escenas visuales (fullscreen, las escenas manejan su propio layout)
const VISUAL_CONTAINER_STYLE = {
  position: 'fixed' as const,
  top: '0',
  left: '0',
  right: '0',
  bottom: '0',
  background: '#000000',
  overflow: 'hidden',
};

export function SceneRenderer() {
  const {
    currentScene,
    mode,
    isMenuMode,
    isExploreMode,
    nextScene,
    enterExploreMode,
    startGuided,
    startExplore,
  } = useSceneManager();

  // Debug logging
  useEffect(() => {
    console.log('[SceneRenderer] Mode:', mode, 'Scene:', currentScene?.id, 'Type:', currentScene?.type);
  }, [mode, currentScene?.id, currentScene?.type]);

  // Modo menú principal (texto)
  if (isMenuMode) {
    return (
      <div style={TEXT_CONTAINER_STYLE}>
        <MenuScene onStartGuided={startGuided} onStartExplore={startExplore} />
      </div>
    );
  }

  // Modo exploración (visual)
  if (isExploreMode) {
    return <ExploreScene />;
  }

  // Modo guiado - renderizar escenas narrativas
  const renderScene = () => {
    console.log('[SceneRenderer] Rendering scene:', currentScene.type);

    switch (currentScene.type) {
      case 'intro':
        return (
          <div style={TEXT_CONTAINER_STYLE}>
            <IntroScene onNext={nextScene} />
          </div>
        );

      case 'memory':
        console.log('[SceneRenderer] Rendering MemoryScene');
        return <MemoryScene onNext={nextScene} />;

      case 'doubt':
        return (
          <div style={TEXT_CONTAINER_STYLE}>
            <DoubtScene onNext={nextScene} />
          </div>
        );

      case 'video':
        console.log('[SceneRenderer] Rendering VideoScene');
        return <VideoScene onNext={nextScene} />;

      case 'final':
        return (
          <div style={TEXT_CONTAINER_STYLE}>
            <FinalScene onEnterExplore={enterExploreMode} />
          </div>
        );

      default:
        console.warn('[SceneRenderer] Unknown scene type:', currentScene.type);
        return null;
    }
  };

  return renderScene();
}
