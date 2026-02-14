'use client';

import { useEffect } from 'react';
import { useAudio } from '@/context/AudioContextProvider';

// Hook para manejar audio segun cambios de escena
export function useAudioManager(sceneId: string) {
  const { state, enableAudio, fadeTo, playVoice } = useAudio();

  useEffect(() => {
    // Acto I: Activar audio tras primer tap
    if (sceneId === 'intro' && !state.enabled) {
      // Se llama desde el componente al hacer tap
    }

    // Acto II -> IV: Bajar audio
    if (sceneId === 'video' && state.enabled) {
      fadeTo(0.1, 1000); // Bajar a 10% para video
    }

    // Acto V: Reproducir voz
    console.log('[useAudioManager] sceneId:', sceneId, 'enabled:', state.enabled, 'voicePlayed:', state.voicePlayed);
    if (sceneId === 'final' && state.enabled && !state.voicePlayed) {
      console.log('[useAudioManager] Calling playVoice() for final scene');
      playVoice();
    }

    return () => {
      // Cleanup si es necesario
    };
  }, [sceneId, state.enabled, state.voicePlayed, fadeTo, playVoice]);

  return {
    enabled: state.enabled,
    enableAudio,
  };
}
