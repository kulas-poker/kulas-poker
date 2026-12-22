// Network first, so every update reaches the phones right away; the saved copy is only a fallback.
// The start film is big and never changes under the same name, so it is kept after the first download.
const CACHE = 'kulas-poker-v2';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
const save = (req, r) => { if (r.status === 200) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {}); } return r; };
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin || e.request.headers.has('range')) return;
  if (/\.(mp4|mp3)$|\/dealer\/.*\.webp$/.test(url.pathname)) { e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(r => save(e.request, r)))); return; }
  e.respondWith(fetch(e.request).then(r => save(e.request, r)).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
