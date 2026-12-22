// TaskFlow service worker — offline-first app shell cache.
// Week 17-19 learning: cache strategies (cache-first for shell, network-first for API later).
const CACHE = "taskflow-v3";
const SHELL = ["./", "./index.html", "./styles.css", "./app.js",
               "./manifest.webmanifest", "./icons/icon.svg"];
// Optional assets: cached when present, but a missing one must never
// fail service-worker installation (cache.addAll is all-or-nothing).
const OPTIONAL = ["./icons/icon-192.png", "./icons/icon-512.png",
                  "./icons/apple-touch-icon.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE).then(async (c) => {
      await c.addAll(SHELL);
      await Promise.allSettled(OPTIONAL.map((url) => c.add(url)));
    })
  );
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
