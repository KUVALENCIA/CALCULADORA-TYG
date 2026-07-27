const CACHE_NAME = 'tyg-cache-v1';
const urlsToCache = [
  './',
  './index.html',
  './manifest.json'
];

// Instalar y guardar en caché inicialmente
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        return cache.addAll(urlsToCache);
      })
  );
});

// Interceptar las peticiones de red
self.addEventListener('fetch', event => {
  event.respondWith(
    // Intentar buscar en la red primero (para tener siempre la versión actualizada)
    fetch(event.request)
      .then(response => {
        // Si hay internet y responde, actualizamos el caché en segundo plano
        if (response && response.status === 200) {
          const responseClone = response.clone();
          caches.open(CACHE_NAME).then(cache => {
            cache.put(event.request, responseClone);
          });
        }
        return response;
      })
      .catch(() => {
        // Si falla la red (sin internet), mostramos lo que hay en el caché
        return caches.match(event.request);
      })
  );
});
