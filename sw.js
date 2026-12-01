/* Cellar Atlas offline cache. Version 202612011055 */
const CACHE = "cellar-atlas-202612011055";
const SHELL = ["./","index.html","manifest.webmanifest","data.js","drinks2.js","grapes.js","vendor/echarts.min.js","vendor/world.js","icons/icon-180.png","icons/icon-192.png","icons/icon-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(caches.open(CACHE).then(async cache => {
    const cached = await cache.match(e.request, { ignoreSearch: true });
    const network = fetch(e.request).then(res => {
      if (res && (res.ok || res.type === "opaque")) cache.put(e.request, res.clone());
      return res;
    }).catch(() => cached || (e.request.mode === "navigate" ? cache.match("index.html") : undefined));
    return cached || network;
  }));
});
