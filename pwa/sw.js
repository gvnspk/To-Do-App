// TaskFlow service worker — offline-first app shell cache.
// Week 17-19 learning: cache strategies (cache-first for shell, network-first for API later).
const CACHE = "taskflow-v2";
const SHELL = ["./", "./index.html", "./styles.css", "./app.js",
               "./manifest.webmanifest", "./icons/icon.svg", "./icons/icon-192.png",
               "./icons/icon-512.png", "./icons/apple-touch-icon.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)));
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) =>
    Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))));
  self.clients.claim();
});

self.addEventListener("fetch", (e) => {
  e.respondWith(
    caches.match(e.request).then((hit) => hit || fetch(e.request))
  );
});
