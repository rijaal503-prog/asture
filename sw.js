// ASTURE service worker: kaliya bogagga dadweynaha (app shell) ayaa la kaydiyaa.
// Xogta caafimaadka, fariimaha iyo API-yada MARNABA lama kaydiyo.
const CACHE = "asture-v2";
const SHELL = ["./", "index.html", "app.js", "api.js", "i18n.js", "data.js", "logo.svg", "icon-192.png", "favicon.png", "manifest.webmanifest"];
self.addEventListener("install", (e) => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).catch(() => {})); });
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k))))); self.clients.claim(); });
self.addEventListener("fetch", (e) => {
  const req = e.request, u = new URL(req.url);
  if (req.method !== "GET" || u.origin !== location.origin) return; // Firebase, lacag-bixin, Jitsi: toos
  e.respondWith(fetch(req, { cache: "no-cache" }).then((res) => { if (res.ok && res.type === "basic") { const c = res.clone(); caches.open(CACHE).then((x) => x.put(req, c)); } return res; }).catch(() => caches.match(req).then((m) => m || caches.match("index.html"))));
});
