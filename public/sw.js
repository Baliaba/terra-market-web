self.addEventListener('install', (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

// Basic offline fallback: try network first, then cache, then offline stub
self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  event.respondWith(
    fetch(request)
      .then((response) => {
        const responseClone = response.clone();
        caches.open('terramarket-runtime').then((cache) => {
          cache.put(request, responseClone).catch(() => {});
        });
        return response;
      })
      .catch(async () => {
        const cached = await caches.match(request);
        if (cached) return cached;
        if (request.destination === 'document') {
          return new Response(
            '<!doctype html><html><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width, initial-scale=1"/><title>Hors ligne</title></head><body><h1>Mode hors ligne</h1><p>Le contenu n\'est pas disponible hors ligne.</p></body></html>',
            { headers: { 'Content-Type': 'text/html' } }
          );
        }
        return Response.error();
      })
  );
});


