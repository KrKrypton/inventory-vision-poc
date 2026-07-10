/**
 * Reemplaza service workers viejos de otros sitios CNG en :4322.
 * No cachea nada — solo libera el scope al recargar.
 */
self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.map((k) => caches.delete(k))))
  );
});
