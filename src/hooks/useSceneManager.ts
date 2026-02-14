'use client';

import { useState, useCallback, useEffect } from 'react';
import { scenes } from '@/data/scenes';

export type AppMode = 'menu' | 'guided' | 'explore';

export function useSceneManager() {
  const [currentSceneIndex, setCurrentSceneIndex] = useState(0);
  const [mode, setMode] = useState<AppMode>('menu');

  const currentScene = scenes[currentSceneIndex];
  const isLastScene = currentSceneIndex === scenes.length - 1;
  const isExploreMode = mode === 'explore';
  const isMenuMode = mode === 'menu';

  // Debug logging
  useEffect(() => {
    console.log('[useSceneManager] State updated:', {
      mode,
      currentSceneIndex,
      currentSceneId: currentScene?.id,
      currentSceneType: currentScene?.type,
      isMenuMode,
      isExploreMode,
      isLastScene,
    });
  }, [mode, currentSceneIndex, currentScene?.id, currentScene?.type, isMenuMode, isExploreMode, isLastScene]);

  const startGuided = useCallback(() => {
    console.log('[useSceneManager] startGuided called - setting mode to "guided"');
    setMode('guided');
    setCurrentSceneIndex(0);
  }, []);

  const startExplore = useCallback(() => {
    console.log('[useSceneManager] startExplore called - setting mode to "explore"');
    setMode('explore');
  }, []);

  const nextScene = useCallback(() => {
    console.log('[useSceneManager] nextScene called, isExploreMode:', isExploreMode);
    if (isExploreMode) {
      console.log('[useSceneManager] Skipping nextScene - in explore mode');
      return; // No avanzar en modo exploracion
    }

    if (!isLastScene) {
      console.log('[useSceneManager] Advancing to next scene, current index:', currentSceneIndex);
      setCurrentSceneIndex(prev => prev + 1);
    } else {
      console.log('[useSceneManager] Last scene reached - entering explore mode');
      // Ultima escena del story -> ofrecer exploracion
      setMode('explore');
    }
  }, [isLastScene, isExploreMode, currentSceneIndex]);

  const goToScene = useCallback((sceneId: string) => {
    console.log('[useSceneManager] goToScene called with sceneId:', sceneId);
    const index = scenes.findIndex(s => s.id === sceneId);
    if (index !== -1) {
      console.log('[useSceneManager] Found scene at index:', index);
      setCurrentSceneIndex(index);
    }
  }, []);

  const enterExploreMode = useCallback(() => {
    console.log('[useSceneManager] enterExploreMode called');
    setMode('explore');
  }, []);

  const returnToMenu = useCallback(() => {
    console.log('[useSceneManager] returnToMenu called');
    setMode('menu');
    setCurrentSceneIndex(0);
  }, []);

  return {
    currentScene,
    currentSceneIndex,
    mode,
    isMenuMode,
    isExploreMode,
    nextScene,
    goToScene,
    enterExploreMode,
    startGuided,
    startExplore,
    returnToMenu,
  };
}
