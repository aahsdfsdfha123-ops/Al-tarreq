// Service worker: بيخزن ملفات الموقع والبيانات علشان يفتح من غير نت.
// لما تغيّر أي ملف (خصوصاً data.js) غيّر رقم VERSION هنا علشان التحديث يوصل للمستخدمين.
const VERSION = "v18";
const CACHE = "ala-el-tareeq-" + VERSION;
const FILES = [
  "./", "./index.html", "./style.css", "./app.js", "./data.js",
  "./manifest.webmanifest",
  "./icon.png", "./intro.mp4", "./intro-poster.jpg", "./favicon.png", "./icon-192.png",
  "./icon-512.png", "./icon-maskable-512.png", "./apple-touch-icon.png"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// الملفات: من النت لو متاح (علشان البيانات تتحدث)، ولو مفيش نت من الكاش.
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy));
        return res;
      })
      .catch(() => caches.match(e.request).then((r) => r || caches.match("./index.html")))
  );
});
