const CACHE = "pulsora-v18";
const ASSETS = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./sora-512.webp", "./sora-device.webp", "./sora-tv.webp", "./sora-shelf.webp", "./sora-tv2.webp", "./sora-room.webp", "./sora-sprites/sora-surpreso.webp", "./sora-sprites/sora-pulando.webp", "./sora-sprites/sora-apaixonado.webp", "./sora-sprites/sora-comendo.webp", "./sora-sprites/sora-banho.webp", "./sora-sprites/sora-dormindo.webp", "./sora-sprites/sora-andando.webp", "./sora-sprites/sora-correndo.webp", "./sora-sprites/sora-tonto.webp", "./sora-sprites/sora-chorando.webp", "./sora-sprites/sora-bravo.webp"];
self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    fetch(event.request).then((response) => {
      const copy = response.clone();
      caches.open(CACHE).then((cache) => cache.put(event.request, copy));
      return response;
    }).catch(() => caches.match(event.request).then((cached) => cached || caches.match("./index.html")))
  );
});
