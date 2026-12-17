/* FontaPro · Service Worker
   - HTML: SIEMPRE desde red (si hay conexión) → los cambios se ven al recargar.
   - Iconos/manifest: desde caché (funciona sin cobertura).
   - Al publicarse un nuevo sw.js, se activa solo: nunca más subir versiones. */
const CACHE = 'fontapro-sw-v3';

const CORE = [
  './',
  './index.html',
  './manifest.json',
  './icons/icon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png'
];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE)
      .then(function (c) { return c.addAll(CORE); })
      .catch(function () { /* si falta algún icono, no bloquear la instalación */ })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys()
      .then(function (ks) {
        return Promise.all(
          ks.filter(function (k) { return k !== CACHE; })
            .map(function (k) { return caches.delete(k); })
        );
      })
      .then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;

  var url;
  try { url = new URL(req.url); } catch (err) { return; }
  if (url.origin !== self.location.origin) return;

  /* Navegaciones / HTML → red primero, caché de reserva */
  if (req.mode === 'navigate' || url.pathname.indexOf('.html') >= 0 || url.pathname.slice(-1) === '/') {
    e.respondWith(
      fetch(req).then(function (r) {
        var copia = r.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copia); });
        return r;
      }).catch(function () {
        return caches.match(req).then(function (m) {
          return m || caches.match('./index.html');
        });
      })
    );
    return;
  }

  /* Estáticos (iconos, manifest…) → caché primero, se actualizan solos */
  e.respondWith(
    caches.match(req).then(function (cached) {
      var red = fetch(req).then(function (r) {
        if (r && r.status === 200) {
          var copia = r.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copia); });
        }
        return r;
      }).catch(function () { return cached; });
      return cached || red;
    })
  );
});