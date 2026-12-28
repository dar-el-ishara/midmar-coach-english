/* خدمة العمل أوفلاين: الشبكة الأول (عشان التحديثات توصل)، والكاش بديل لما النت يقطع */
<<<<<<< HEAD
const CACHE = "mce-v4";
=======
const CACHE = "mce-v3";
>>>>>>> feat(listening): ٣٠ درس استماع بنص مسموع وتدريبات وأوفلاين + عقد توليد صوت
const ASSETS = [
  "./", "./index.html", "./manifest.webmanifest", "./css/app.css",
  "./js/core.js", "./js/audio.js", "./js/views.js", "./js/views-mistakes.js", "./js/boot.js",
  "./js/data/curriculum.js", "./js/data/glossary.js", "./js/data/mistakes.js", "./js/data/scenarios.js", "./js/data/sources.js", "./js/data/audio-map.js", "./js/data/exittests.js",
  "./js/data/lessons-pre-a1.js", "./js/data/lessons-a1.js", "./js/data/lessons-a2.js",
  "./js/data/lessons-b1.js", "./js/data/lessons-b2.js", "./js/data/lessons-c1.js",
  "./js/data/listening.js"
];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS).catch(() => {})).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  /* صوت متولّد: كاش أول (بنحمّله مرة واحدة ويفضل أوفلاين) */
  const url = new URL(e.request.url);
  if (url.pathname.indexOf("/audio/") >= 0) {
    e.respondWith(caches.match(e.request).then((hit) => hit || fetch(e.request).then((res) => {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put(e.request, copy)).catch(() => {});
      return res;
    })));
    return;
  }
  e.respondWith(
    fetch(e.request).then((res) => {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put(e.request, copy)).catch(() => {});
      return res;
    }).catch(() => caches.match(e.request).then((hit) => hit || caches.match("./index.html")))
  );
});
