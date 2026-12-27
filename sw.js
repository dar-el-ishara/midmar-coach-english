/* خدمة العمل أوفلاين: كاش كل ملفات التطبيق */
const CACHE = "mce-v1";
const ASSETS = [
  "./", "./index.html", "./manifest.webmanifest", "./css/app.css",
  "./js/core.js", "./js/views.js", "./js/boot.js",
  "./js/data/curriculum.js", "./js/data/glossary.js", "./js/data/scenarios.js", "./js/data/sources.js",
  "./js/data/lessons-pre-a1.js", "./js/data/lessons-a1.js", "./js/data/lessons-a2.js",
  "./js/data/lessons-b1.js", "./js/data/lessons-b2.js", "./js/data/lessons-c1.js"
];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS).catch(() => {})).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    caches.match(e.request).then((hit) => hit || fetch(e.request).then((res) => {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put(e.request, copy)).catch(() => {});
      return res;
    }).catch(() => caches.match("./index.html")))
  );
});
