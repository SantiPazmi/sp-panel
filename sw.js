/* Copia sin conexión de la app del docente (solo funciona si algún día se aloja en https; abierta como archivo no se usa).
   Sube VERSION cada vez que cambies archivos. Las solicitudes y los certificados NUNCA se guardan en caché. */
const VERSION = 'rutas-docente-7';
const ARCHIVOS = ["./app.css", "./app.js", "./config.js", "./datos/asignaturas.js", "./datos/guias-animacion.js", "./datos/guias-direccion.js", "./datos/guias-imagen.js", "./datos/membrete.js", "./datos/rubricas.js", "./datos/rubricas-por-nota.js", "./estadisticas.js", "./evaluacion.js", "./icons/apple-touch-icon.png", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/icon-512-maskable.png", "./icons/icon.svg", "./icons/logo-ute.png", "./index.html", "./manifest.webmanifest", "./solicitudes.js"];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;   // Supabase y CDN: siempre a la red
  e.respondWith(fetch(r).then(n => { const c = n.clone(); caches.open(VERSION).then(x => x.put(r, c)); return n; }).catch(() => caches.match(r, { ignoreSearch: true })));
});
