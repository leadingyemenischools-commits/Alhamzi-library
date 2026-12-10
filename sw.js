const CACHE = 'alhamzi-library-v13';
const ASSETS = [
  './',
  './index.html',
  './library.js/library.js',
  './editor-settings.js',
  './library-pro.js',
  './library-advanced.js',
  './posts.json',
  './settings.json',
  './manifest.json',
  './IMG-20261209-WA0055%282%29.jpg',
  './IMG-20261206-WA0079%281%29.jpg'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => Promise.all(ASSETS.map(url => cache.add(url).catch(() => {}))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);
  const freshFirst =
    url.pathname.endsWith('/index.html') ||
    url.pathname.endsWith('/library.js') ||
    url.pathname.endsWith('/editor-settings.js') ||
    url.pathname.endsWith('/library-pro.js') ||
    url.pathname.endsWith('/library-advanced.js') ||
    url.pathname.endsWith('/posts.json') ||
    url.pathname.endsWith('/settings.json') ||
    url.pathname.endsWith('/');

  if (freshFirst) {
    event.respondWith(
      fetch(event.request)
        .then(response => {
          const copy = response.clone();
          caches.open(CACHE).then(cache => cache.put(event.request, copy)).catch(() => {});
          return response;
        })
        .catch(() => caches.match(event.request))
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then(cached => {
      const network = fetch(event.request).then(response => {
        const copy = response.clone();
        caches.open(CACHE).then(cache => cache.put(event.request, copy)).catch(() => {});
        return response;
      }).catch(() => cached);
      return cached || network;
    })
  );
});
