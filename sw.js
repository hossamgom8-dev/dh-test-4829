const CACHE = "darhamid-v4";
const BASE = self.registration.scope;
const PAGES = ["index.html","history.html","news.html","gallery.html","contact.html","groups.html","support.html","developer.html","theme.css","manifest.json","firebase.js","images/logo.webp","images/icon-192.png"].map(p => new URL(p, BASE).href);

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(PAGES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

function timeout(ms) { return new Promise((_, rej) => setTimeout(rej, ms)); }

self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET") return;
  const u = new URL(r.url);

  if (u.origin === "https://www.gstatic.com" && u.pathname.startsWith("/firebasejs/")) {
    e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => {
      if (res.ok) { const c = res.clone(); caches.open(CACHE).then(x => x.put(r, c)); }
      return res;
    })));
    return;
  }

  if (u.origin !== location.origin) return;

  e.respondWith(
    Promise.race([fetch(r), timeout(5000)]).then(res => {
      if (res.ok) { const c = res.clone(); caches.open(CACHE).then(x => x.put(r, c)); }
      return res;
    }).catch(() => caches.match(r).then(m => m || caches.match(new URL("index.html", BASE).href)))
  );
});
