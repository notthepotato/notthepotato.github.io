// Lets Road Scanner open with no internet. The newest page always wins: the saved copy is only
// used when the network can't deliver one within a few seconds.
const CACHE = "road-scanner-1";
const FILES = ["./", "app.webmanifest", "icon-180.png", "icon-512.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  // Other pages of this site share the storage, so only touch our own old caches.
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k.startsWith("road-scanner-") && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.registration.scope)) return;
  const page = e.request.mode === "navigate";
  const saved = () => caches.open(CACHE).then((c) => c.match(page ? "./" : e.request));
  const fresh = fetch(e.request).then(async (r) => {
    if (r.ok) {
      const copy = r.clone();
      const c = await caches.open(CACHE);
      await c.put(page ? "./" : e.request, copy).catch(() => {});
    }
    return r;
  });
  e.waitUntil(fresh.catch(() => {}));
  const slow = new Promise((resolve) => setTimeout(resolve, 4000)).then(saved);
  e.respondWith(
    Promise.race([fresh, slow.then((r) => r || fresh)]).catch(async () => (await saved()) || Response.error()));
});
