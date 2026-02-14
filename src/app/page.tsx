'use client';

import { AudioContextProvider } from '@/context/AudioContextProvider';
import { SceneRenderer } from '@/components/SceneRenderer';

export default function HomePage() {
  return (
    <AudioContextProvider>
      <SceneRenderer />
    </AudioContextProvider>
  );
}
