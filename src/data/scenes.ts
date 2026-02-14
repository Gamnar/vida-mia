import { Scene } from '@/types/app';

// Configuracion de escenas
// Acto I: Presencia
// Acto II: Recuerdos (12-15 fotos con microfrases, resto sin texto)
// Acto III: Duda
// Acto IV: Intensidad (video o fallback)
// Acto V: Permanencia + Voz
// Modo Exploracion

export const scenes: Scene[] = [
  // Acto I - Presencia
  {
    id: 'intro',
    type: 'intro',
  },

  // Acto II - Recuerdos
  {
    id: 'memories',
    type: 'memory',
  },

  // Acto III - Duda
  {
    id: 'doubt',
    type: 'doubt',
  },

  // Acto IV - Intensidad
  {
    id: 'video',
    type: 'video',
  },

  // Acto V - Permanencia
  {
    id: 'final',
    type: 'final',
  },
];

// Textos de Acto III - Duda
export const doubtTexts = [
  'A veces tengo miedo.',
  'A veces dudo.',
  'Pero siempre elijo quedarme.',
];

// Textos de intro
export const introTexts = [
  'Aunque no este aqui fisicamente...',
  'Estoy contigo.',
];
