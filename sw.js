const CACHE = 'alhamzi-library-v69';
const ASSETS = [
  './',
  './index.html',
  './library-v2.html',
  './library-v3.html',
  './library.js',
  './editor-settings.js',
  './library-fix.js',
  './library-pro.js',
  './library-advanced.js',
  './library-media.js',
  './library-rest.js',
  './library-pwa.js',
  './library-ai.js',
  './library-stats.js',
  './library-audio.js',
  './library-share.js',
  './library-admin.js',
  './manifest.json',
  './logo-transparent.png',
  './editor-logo.png',
  './lib-logo.png',
  './editor.png',
  './cover.jpg',
  './IMG-20261206-WA0079%281%29.jpg',
  './operetta.mp3',
  './operetta2.mp3',
  './nasheed3.mp3',
  './nasheed4.mp3',
  './nasheed5.mp3',
  './nasheed6.mp3',
  './windows.json',
  './app-bayan-1.html',
  './app-bayan-2.html'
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

self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('fetch', event => {
  if (event.request.url.indexOf('api.github.com') !== -1) {
    event.respondWith(fetch(event.request));
    return;
  }
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (event.request.headers.has('range')) {
    event.respondWith(fetch(event.request));
    return;
  }
  if (
    url.hostname.includes('everyayah.com') ||
    url.hostname.includes('cdn.islamic.network') ||
    url.hostname.includes('api.alquran.cloud')
  ) {
    event.respondWith(fetch(event.request).catch(() => Response.error()));
    return;
  }
  if (
    url.pathname.endsWith('/posts.json') ||
    url.pathname.endsWith('/settings.json') ||
    url.pathname.endsWith('/sections.json') ||
    url.pathname.endsWith('/windows.json')
  ) {
    event.respondWith(
      fetch(event.request, { cache: 'no-store' }).catch(async () => {
        const cached = await caches.match(event.request);
        if (cached) return cached;
        return Response.error();
      })
    );
    return;
  }
  const isFontRequest =
    url.hostname === 'fonts.googleapis.com' ||
    url.hostname === 'fonts.gstatic.com';
  if (isFontRequest) {
    event.respondWith(
      caches.match(event.request).then(cached => {
        const network = fetch(event.request).then(response => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE).then(cache => cache.put(event.request, copy)).catch(() => {});
          }
          return response;
        }).catch(() => cached);
        return cached || network;
      })
    );
    return;
  }
  const freshFirst =
    event.request.mode === 'navigate' ||
    url.pathname.endsWith('/index.html') ||
    url.pathname.endsWith('/library-v2.html') ||
    url.pathname.endsWith('/library-v3.html') ||
    url.pathname.endsWith('/library.js') ||
    url.pathname.endsWith('/editor-settings.js') ||
    url.pathname.endsWith('/library-fix.js') ||
    url.pathname.endsWith('/library-pro.js') ||
    url.pathname.endsWith('/library-advanced.js') ||
    url.pathname.endsWith('/library-media.js') ||
    url.pathname.endsWith('/library-rest.js') ||
    url.pathname.endsWith('/library-pwa.js') ||
    url.pathname.endsWith('/library-ai.js') ||
    url.pathname.endsWith('/library-stats.js') ||
    url.pathname.endsWith('/library-audio.js') ||
    url.pathname.endsWith('/library-share.js') ||
    url.pathname.endsWith('/library-admin.js') ||
    url.pathname.endsWith('/manifest.json') ||
    url.pathname.endsWith('/logo-transparent.png') ||
    url.pathname.endsWith('/editor-logo.png') ||
    url.pathname.endsWith('/lib-logo.png') ||
    url.pathname.endsWith('/editor.png') ||
    url.pathname.endsWith('/cover.jpg') ||
    url.pathname.endsWith('/app-bayan-1.html') ||
    url.pathname.endsWith('/app-bayan-2.html') ||
    url.pathname.endsWith('/');
  if (freshFirst) {
    event.respondWith(
      fetch(event.request)
        .then(response => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE).then(cache => cache.put(event.request, copy)).catch(() => {});
          }
          return response;
        })
        .catch(async () => {
          const cached = await caches.match(event.request);
          if (cached) return cached;
          if (event.request.mode === 'navigate') {
            return caches.match('./index.html');
          }
          return Response.error();
        })
    );
    return;
  }
  event.respondWith(
    caches.match(event.request).then(cached => {
      const network = fetch(event.request).then(response => {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(CACHE).then(cache => cache.put(event.request, copy)).catch(() => {});
        }
        return response;
      }).catch(() => cached);
      return cached || network;
    })
  );
});
