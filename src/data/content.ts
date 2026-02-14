import { ProjectConfig } from '@/types/app';

// Configuracion del proyecto
// El video esta listo y optimizado (59MB)
export const projectConfig: ProjectConfig = {
  hasVideo: true,
  videoUrl: '/videos/main.mp4',
  fallbackImages: [
    '/images/narrative/IMG_20250212_212513.jpg',
    '/images/narrative/IMG_20250315_202456.jpg',
    '/images/narrative/IMG_20250319_220547.jpg',
  ],
};

// Metadatos para PWA
export const appMetadata = {
  name: 'Vida Mia',
  description: 'Para siempre',
  themeColor: '#000000',
};

// Imágenes narrativas principales (15 fotos con microfrases)
export const narrativeImages = [
  { src: '/images/narrative/IMG_20250212_212513.jpg', text: 'El día que todo cambió.' },
  { src: '/images/narrative/IMG_20250315_202456.jpg', text: 'No sabía que estaba empezando algo enorme.' },
  { src: '/images/narrative/IMG_20250319_220547.jpg', text: 'Aquí tenía miedo.' },
  { src: '/images/narrative/IMG_20250827_195338.jpg', text: 'Aquí estaba feliz.' },
  { src: '/images/narrative/IMG_20251127_011758_776.webp', text: '' },
  { src: '/images/narrative/IMG-20250312-WA0017.jpg', text: '' },
  { src: '/images/narrative/IMG-20250419-WA0045.jpg', text: '' },
  { src: '/images/narrative/IMG-20250515-WA0132.jpg', text: '' },
  { src: '/images/narrative/IMG-20250515-WA0136.jpg', text: '' },
  { src: '/images/narrative/IMG_20250816-WA0135.jpg', text: '' },
  { src: '/images/narrative/IMG_20250816-WA0136.jpg', text: '' },
  { src: '/images/narrative/IMG_20251108-WA0013.jpg', text: '' },
  { src: '/images/narrative/IMG_20251108-WA0029.jpg', text: '' },
  { src: '/images/narrative/IMG_20251222-WA0354.jpg', text: '' },
  { src: '/images/narrative/IMG_20260207-WA0137.jpg', text: '' },
];

// Imágenes de exploración (todas las fotos para el modo rejugabilidad)
export const explorationImages = [
  '/images/exploration/IMG_20250313_005417_330.webp',
  '/images/exploration/IMG_20250315_201606.jpg',
  '/images/exploration/IMG_20250317_134953.jpg',
  '/images/exploration/IMG_20250330_000345.jpg',
  '/images/exploration/IMG_20250330_000351.jpg',
  '/images/exploration/IMG_20250419_183354.jpg',
  '/images/exploration/IMG_20250420_010029_597.webp',
  '/images/exploration/IMG_20250422_161420.jpg',
  '/images/exploration/IMG_20250827_195237.jpg',
  '/images/exploration/IMG_20251104_234433_803.webp',
  '/images/exploration/IMG_20251108_023040.jpg',
  '/images/exploration/IMG-20250419-WA0053.jpg',
  '/images/exploration/IMG-20250515-WA0130.jpg',
  '/images/exploration/IMG-20250608-WA0095.jpg',
  '/images/exploration/IMG-20250811-WA0001.jpg',
  '/images/exploration/IMG-20250811-WA0003.jpg',
  '/images/exploration/IMG-20250811-WA0014.jpg',
  '/images/exploration/IMG-20250811-WA0016.jpg',
  '/images/exploration/IMG-20250811-WA0023.jpg',
  '/images/exploration/IMG-20250811-WA0025.jpg',
  '/images/exploration/IMG_20250816-WA0112.jpg',
  '/images/exploration/IMG_20250816-WA0129.jpg',
  '/images/exploration/IMG_20250816-WA0134.jpg',
  '/images/exploration/IMG_20250816-WA0137.jpg',
  '/images/exploration/IMG_20250831-WA0009.jpg',
  '/images/exploration/IMG_20250831-WA0018.jpg',
  '/images/exploration/IMG_20250927-WA0050.jpg',
  '/images/exploration/IMG_20251108-WA0014.jpg',
  '/images/exploration/IMG_20251108-WA0030.jpg',
  '/images/exploration/IMG_20251121-WA0097.jpg',
  '/images/exploration/IMG_20251222-WA0234.jpg',
];
