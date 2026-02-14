// Tipos principales para Shikita

export type SceneType = "menu" | "intro" | "memory" | "doubt" | "video" | "final" | "explore";

export interface Scene {
  id: string;
  type: SceneType;
}

export interface MemoryScene extends Scene {
  type: "memory";
  images: MemoryImage[];
}

export interface MemoryImage {
  id: string;
  src: string;
  text?: string;
  textPosition?: "top-left" | "top-right" | "bottom-left" | "bottom-right" | "center";
}

export interface ProjectConfig {
  hasVideo: boolean;
  videoUrl?: string;
  fallbackImages?: string[];
}

export interface AudioState {
  enabled: boolean;
  musicPlaying: boolean;
  voicePlayed: boolean;
  currentVolume: number;
  fading: boolean;
  targetVolume: number;
}
