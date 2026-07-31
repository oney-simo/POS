const CACHE_NAME = "pos-cache-v1";

const urlsToCache = [
  "./",
  "index.html",
  "script.js",
  "sales.html",
  "sales.js",
  "profit.html",
  "profit.js",
  "style.css",
  "sales.css",
  "profit.css"
];

// Install service worker
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(urlsToCache);
    })
  );
});

// Fetch from cache first
self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});