'use client';

import React, { createContext, useContext, useState, useRef, useCallback } from 'react';
import { AudioState } from '@/types/app';

interface AudioContextValue {
  state: AudioState;
  enableAudio: () => Promise<void>;
  setVolume: (volume: number) => void;
  playVoice: () => Promise<void>;
  fadeTo: (targetVolume: number, duration?: number) => Promise<void>;
}

const AudioContext = createContext<AudioContextValue | undefined>(undefined);

export function AudioContextProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AudioState>({
    enabled: false,
    musicPlaying: false,
    voicePlayed: false,
    currentVolume: 0,
    fading: false,
    targetVolume: 0.4, // 40% volumen base
  });

  const audioContextRef = useRef<AudioContext | null>(null);
  const musicSourceRef = useRef<AudioBufferSourceNode | null>(null);
  const voiceSourceRef = useRef<AudioBufferSourceNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);

  // Inicializar AudioContext (requiere interaccion del usuario)
  const enableAudio = useCallback(async () => {
    if (state.enabled) return;

    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      audioContextRef.current = ctx;
      const gainNode = ctx.createGain();
      gainNode.gain.value = 0;
      gainNode.connect(ctx.destination);
      gainNodeRef.current = gainNode;

      // Cargar y reproducir música de fondo en loop
      try {
        const response = await fetch('/audio/the-swan.mp3');
        if (!response.ok) throw new Error('Audio file not found');
        const arrayBuffer = await response.arrayBuffer();
        if (arrayBuffer.byteLength === 0) throw new Error('Audio file is empty');

        const audioBuffer = await ctx.decodeAudioData(arrayBuffer);

        // Crear fuente de música
        const musicSource = ctx.createBufferSource();
        musicSource.buffer = audioBuffer;
        musicSource.loop = true;
        musicSource.connect(gainNode);
        musicSource.start(0);
        musicSourceRef.current = musicSource;

        console.log('[AudioContext] Música cargada y reproduciendo');
      } catch (musicError) {
        console.warn('[AudioContext] No se pudo cargar la música (archivo vacío o no existe):', musicError);
        console.warn('[AudioContext] La experiencia continuará sin música de fondo');
        // Continuar sin música si falla la carga
      }

      setState(prev => ({
        ...prev,
        enabled: true,
        musicPlaying: true,
        currentVolume: 0,
      }));

      // Fade in de musica (si existe)
      await fadeTo(0.3, 3000); // 30% volumen, 3 segundos fade in
    } catch (error) {
      console.error('Error al iniciar audio:', error);
    }
  }, [state.enabled]);

  const fadeTo = useCallback(async (targetVolume: number, duration: number = 1000) => {
    if (!gainNodeRef.current || !audioContextRef.current) return;

    setState(prev => ({ ...prev, fading: true, targetVolume }));

    const currentTime = audioContextRef.current.currentTime;
    gainNodeRef.current.gain.cancelScheduledValues(currentTime);
    gainNodeRef.current.gain.setValueAtTime(gainNodeRef.current.gain.value, currentTime);
    gainNodeRef.current.gain.linearRampToValueAtTime(targetVolume, currentTime + duration / 1000);

    await new Promise(resolve => setTimeout(resolve, duration));

    setState(prev => ({
      ...prev,
      fading: false,
      currentVolume: targetVolume,
    }));
  }, []);

  const setVolume = useCallback((volume: number) => {
    if (gainNodeRef.current) {
      gainNodeRef.current.gain.value = volume;
      setState(prev => ({ ...prev, currentVolume: volume }));
    }
  }, []);

  const playVoice = useCallback(async () => {
    console.log('[AudioContext] playVoice called, voicePlayed:', state.voicePlayed, 'audioContext:', !!audioContextRef.current);
    if (state.voicePlayed || !audioContextRef.current) {
      console.log('[AudioContext] playVoice skipped - voicePlayed:', state.voicePlayed, 'or no audioContext');
      return;
    }

    try {
      console.log('[AudioContext] Starting voice playback...');
      // Bajar musica a 40%
      await fadeTo(0.16, 1000); // 40% de 0.4 = 0.16

      // TODO: Cargar y reproducir voz
      // Por ahora, solo simulamos
      console.log('[AudioContext] Setting voicePlayed to true');
      setState(prev => ({ ...prev, voicePlayed: true }));

      // Esperar duracion de voz (8-15s promedio)
      await new Promise(resolve => setTimeout(resolve, 12000));

      // 2s silencio
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Volver musica suavemente
      await fadeTo(0.4, 2000);
      console.log('[AudioContext] Voice playback completed');
    } catch (error) {
      console.error('Error al reproducir voz:', error);
    }
  }, [state.voicePlayed, fadeTo]);

  return (
    <AudioContext.Provider value={{ state, enableAudio, setVolume, playVoice, fadeTo }}>
      {children}
    </AudioContext.Provider>
  );
}

export function useAudio() {
  const context = useContext(AudioContext);
  if (!context) {
    throw new Error('useAudio must be used within AudioContextProvider');
  }
  return context;
}
