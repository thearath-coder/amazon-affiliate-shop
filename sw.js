// Simple offline cache so the app opens fast and works without signal.
const CACHE = "shop-v1";
const FILES = ["./", "index.html", "styles.css", "app.js", "config.js", "products.js", "manifest.webmanifest",
  "images/tech.jpg", "images/home.jpg", "images/kitchen.jpg", "images/fitness.jpg", "images/icon-192.png", "pwa.js"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// Network first (so updates to products/tag show up), fall back to cache offline.
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then((res) => {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match(e.request))
  );
});
