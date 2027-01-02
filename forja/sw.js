// Permite usar la app sin internet. Primero busca la versión nueva; si no hay red, usa la guardada.
const C = 'forja-29';
self.addEventListener('install', e => {
  e.waitUntil(caches.open(C).then(c => c.addAll(['./', 'figuras.js', 'ejercicios.js', 'bienvenida.js', 'idioma.js', 'sonido.js', 'camara.js', 'paquetes.js', 'plan.js', 'camino.js', 'legal.js', 'comida.js', 'fotos/lista.js', 'escaner.js', 'presupuesto.js', 'calienta.js', 'cambio.js', 'ojo.js', 'terminos.html', 'privacidad.html', 'piel-magma.webp', 'piel-hielo.webp', 'piel-galaxia.webp', 'gema-magma.webp', 'gema-hielo.webp', 'gema-galaxia.webp', 'amigos.js', 'agua.js', 'musica.mp3', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'])));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(k => Promise.all(k.filter(x => x.startsWith('forja-') && x !== C).map(x => caches.delete(x))))
    .then(() => self.clients.claim()));
});
// Al tocar un aviso, abrir la app.
self.addEventListener('notificationclick', e => { e.notification.close(); e.waitUntil(self.clients.matchAll({ type: 'window' }).then(l => l.length ? l[0].focus() : self.clients.openWindow('./'))); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || (new URL(e.request.url).origin !== location.origin && !/fonts\.g/.test(e.request.url))) return;
  // Las fotos de comida no cambian: una vez bajadas salen del celular.
  if (/\/fotos\/.*webp$/.test(new URL(e.request.url).pathname)) return e.respondWith(caches.open('fotos-forja-1').then(c => c.match(e.request).then(h => h || fetch(e.request).then(r => { if (r.ok) e.waitUntil(c.put(e.request, r.clone())); return r; }))));
  // La IA de la cámara pesa unos 20 MB: se baja una sola vez y se guarda aparte.
  if (/\/ia\//.test(new URL(e.request.url).pathname)) return e.respondWith(caches.open('ia-forja-1').then(c => c.match(e.request).then(h => h || fetch(e.request).then(r => { if (r.ok) e.waitUntil(c.put(e.request, r.clone())); return r; }))));
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(C).then(c => c.put(e.request, copy))); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || Response.error())));
});
