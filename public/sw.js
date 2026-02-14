// ============================================================================
// PLAN B IOS SAFARI PWA HARDENING
// ============================================================================
//
// CRÍTICO: Este SW está optimizado para iOS Safari con video grande offline
//
// 1. NO interceptar range requests de video
// 2. NO precachear archivos grandes en install
// 3. Cache First solo para imágenes pequeñas
// 4. Network First para HTML
// ============================================================================

const CACHE_NAME = 'vida-mia-v2';

// Cache First SOLO para imágenes e iconos (NO video)
const CACHE_FIRST_PATHS = ['/images/', '/icons/', '/audio/'];
// Network First para HTML
const NETWORK_FIRST_PATHS = ['/'];

// Assets críticos mínimos para precachear (SIN video, sin imágenes grandes)
const CRITICAL_ASSETS = [
  '/',
  '/manifest.json',
];

// ============================================================================
// INSTALL - Precache mínimo para no saturar iOS
// ============================================================================
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(CRITICAL_ASSETS).catch(() => {
        // Si falla, continuamos anyway
        console.log('Precache parcial, assets se cachearán on-demand');
      });
    })
  );
  self.skipWaiting();
});

// ============================================================================
// FETCH - Estrategia optimizada para iOS + video grande
// ============================================================================
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  const pathname = url.pathname;

  // ============================================
  // CRÍTICO: Video - NO interceptar
  // ============================================
  // Safari iOS maneja mejor los range requests del video directamente
  // El service worker NO debe interferir con el streaming del video
  if (pathname.startsWith('/videos/')) {
    // Dejar que Safari maneje el video directamente
    // Esto permite range requests sin intervención
    event.respondWith(fetch(event.request));
    return;
  }

  // ============================================
  // Cache First - Imágenes e iconos
  // ============================================
  if (CACHE_FIRST_PATHS.some(path => pathname.startsWith(path))) {
    event.respondWith(
      caches.match(event.request).then((cachedResponse) => {
        if (cachedResponse) {
          return cachedResponse;
        }

        return fetch(event.request)
          .then((fetchResponse) => {
            // Solo cachear respuestas exitosas
            if (!fetchResponse || fetchResponse.status !== 200 || fetchResponse.type !== 'basic') {
              return fetchResponse;
            }

            const responseClone = fetchResponse.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, responseClone);
            });
            return fetchResponse;
          })
          .catch(() => {
            return new Response('Offline - Imagen no disponible', {
              status: 503,
              statusText: 'Service Unavailable',
            });
          });
      })
    );
    return;
  }

  // ============================================
  // Network First - HTML (siempre fresh)
  // ============================================
  if (NETWORK_FIRST_PATHS.some(path => pathname.startsWith(path))) {
    event.respondWith(
      fetch(event.request)
        .catch(() => caches.match(event.request))
    );
    return;
  }

  // ============================================
  // Default - Network First con fallback a cache
  // ============================================
  event.respondWith(
    fetch(event.request)
      .catch(() => caches.match(event.request))
  );
});

// ============================================================================
// ACTIVATE - Limpiar caches antiguas
// ============================================================================
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((cacheName) => cacheName !== CACHE_NAME)
          .map((cacheName) => caches.delete(cacheName))
      );
    })
  );
  event.waitUntil(clients.claim());
});
