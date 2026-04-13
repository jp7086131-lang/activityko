/* eslint-disable no-restricted-globals */

const CACHE_NAME = 'my-portfolio-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/manifest.json',
  '/favicon.ico',
  '/logo192.png',
  '/logo512.png',
];

// Install event - cache static assets
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      console.log('Opened cache');
      return cache.addAll(urlsToCache);
    })
  );
  // Skip waiting to activate immediately
  self.skipWaiting();
});

// Activate event - clean up old caches
self.addEventListener('activate', event => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (!cacheWhitelist.includes(cacheName)) {
            console.log('Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// Fetch event - serve from cache, fallback to network
self.addEventListener('fetch', event => {
  // Skip non-GET requests
  if (event.request.method !== 'GET') {
    return;
  }

  // Handle different types of requests
  if (event.request.url.includes('/api')) {
    // Network first for API calls
    event.respondWith(networkFirst(event.request));
  } else if (
    event.request.destination === 'image' ||
    event.request.destination === 'font'
  ) {
    // Cache first for images and fonts
    event.respondWith(cacheFirst(event.request));
  } else {
    // Network first for HTML, CSS, JS
    event.respondWith(networkFirst(event.request));
  }
});

// Cache first strategy
function cacheFirst(request) {
  return caches.match(request).then(response => {
    return (
      response ||
      fetch(request).then(response => {
        // Don't cache if not a successful response
        if (!response || response.status !== 200 || response.type === 'error') {
          return response;
        }

        // Clone the response
        const responseToCache = response.clone();
        caches.open(CACHE_NAME).then(cache => {
          cache.put(request, responseToCache);
        });

        return response;
      })
    );
  });
}

// Network first strategy
function networkFirst(request) {
  return fetch(request)
    .then(response => {
      // Don't cache if not a successful response
      if (!response || response.status !== 200 || response.type === 'error') {
        return response;
      }

      // Clone the response
      const responseToCache = response.clone();
      caches.open(CACHE_NAME).then(cache => {
        cache.put(request, responseToCache);
      });

      return response;
    })
    .catch(() => {
      // Return cached version if network fails
      return caches.match(request).then(response => {
        return (
          response ||
          new Response('Offline - Resource not available', {
            status: 503,
            statusText: 'Service Unavailable',
            headers: new Headers({
              'Content-Type': 'text/plain',
            }),
          })
        );
      });
    });
}

// Handle message from app for cache updates
self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});
