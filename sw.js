// Offline režim. Vždy se nejdřív ptá sítě (databáze otázek tak nikdy nezůstane zastaralá), mezipaměť je jen záloha bez připojení.
const CACHE = "pohadky-v4";
const SHELL = ["./", "index.html", "css/styles.css", "js/data.js", "js/atlas-data.js", "js/reveal-data.js", "js/reveal.js", "js/atlas.js", "js/game.js", "js/storage.js", "js/icons.js", "js/maps.js", "js/mini.js", "js/ui.js", "manifest.webmanifest",
  "assets/fonts/alegreya-latin-400-italic.woff2", "assets/fonts/alegreya-latin-700-normal.woff2", "assets/fonts/alegreya-latin-800-normal.woff2", "assets/fonts/alegreya-latin-ext-400-italic.woff2", "assets/fonts/alegreya-latin-ext-700-normal.woff2", "assets/fonts/alegreya-latin-ext-800-normal.woff2", "assets/fonts/source-sans-3-latin-400-normal.woff2", "assets/fonts/source-sans-3-latin-600-normal.woff2", "assets/fonts/source-sans-3-latin-700-normal.woff2", "assets/fonts/source-sans-3-latin-ext-400-normal.woff2", "assets/fonts/source-sans-3-latin-ext-600-normal.woff2", "assets/fonts/source-sans-3-latin-ext-700-normal.woff2", "assets/icons/icon-192.png", "assets/map/map-world-main.webp"];
self.addEventListener("install", (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys()
  .then((keys) => Promise.all(keys.filter((k) => k.startsWith("pohadky-v") && k !== CACHE).map((k) => caches.delete(k))))
  .then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  e.respondWith(fetch(req, { cache: "no-cache" }).then((res) => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
    return res;
  }).catch(() => caches.match(req, { ignoreSearch: true }).then((hit) => hit || Response.error())));
});
