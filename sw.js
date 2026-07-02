// Pippin Kurs-App — Service Worker (offline-fähige Hülle)
const CACHE = 'pippin-kurs-v1';
const SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './assets/logo.png',
  './assets/pippin-front.png',
  './assets/pippin-face.png',
  './assets/pippin-jump.png',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  // Externe Inhalte (Maus, Videos) nie aus dem Cache erzwingen
  if (url.origin !== location.origin) return;

  // Seiten-Navigation + index.html: NETWORK-FIRST (immer aktuelle Inhalte), Cache als Offline-Fallback
  const isDoc = e.request.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('index.html');
  if (isDoc) {
    e.respondWith(
      fetch(e.request).then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put('./index.html', copy)).catch(() => {});
        return res;
      }).catch(() => caches.match('./index.html'))
    );
    return;
  }

  // Statische Assets (Icons, Bilder): CACHE-FIRST, dann Netz
  e.respondWith(
    caches.match(e.request).then((hit) => hit || fetch(e.request).then((res) => {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put(e.request, copy)).catch(() => {});
      return res;
    }))
  );
});
