// 인터넷이 되면 최신 파일을, 안 되면 저장해 둔 파일을 쓴다. 글꼴은 저장본을 먼저 쓴다.
const CACHE = 'track-v5';
const FILES = ['./', 'style.css', 'art.js', 'foods.js', 'foods-more.js', 'app.js', 'stats.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('track-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const own = new URL(r.url).origin === location.origin;
  const store = (res) => { if (res.ok || res.type === 'opaque') { const copy = res.clone(); e.waitUntil(caches.open(CACHE).then((c) => c.put(r, copy))); } return res; };
  if (own) e.respondWith(fetch(r).then(store).catch(() => caches.match(r, { ignoreSearch: true }).then((m) => m || (r.mode === 'navigate' ? caches.match('./') : Response.error()))));
  else if (['style', 'font'].includes(r.destination)) e.respondWith(caches.match(r).then((m) => m || fetch(r).then(store)));
});
