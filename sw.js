// Service worker for the HoYoverse Game Hub.
// Goal: the site opens when the phone has no connection, and it opens fast after
// the first visit. The page shell is cached on install. Every other file is cached
// the first time it is used (images, data files, styles).
const VERSION = "hoyo-hub-v11";
const SHELL = [
  "/",
  "/index.html",
  "/manifest.webmanifest",
  "/assets/css/style.css",
  "/assets/img/logo.svg",
  "/assets/img/icon-192.png",
  "/assets/img/genshin.jpg",
  "/assets/img/hsr.jpg",
  "/assets/img/zzz.jpg",
  "/assets/img/genshin-7-3.webp",
  "/js/app.js",
];
const MAX_ENTRIES = 1200;

// Cache the page shell, then every script and style the page loads, so the whole
// hub works offline after the first visit. Pictures are cached as they are used.
async function precache(cache) {
  const res = await fetch("/index.html", { cache: "no-store" });
  const html = await res.text();
  const urls = new Set();
  const tags = html.match(/<(?:script|link)\b[^>]*>/g) || [];
  for (const tag of tags) {
    const attr = tag.match(/(?:src|href)="([^"]+)"/);
    if (!attr) continue;
    const url = attr[1];
    if (/^[a-z]+:|^\/\//i.test(url)) continue;   // skip Google Fonts, Translate, data URLs
    urls.add(new URL(url, self.location.origin).pathname);
  }
  await cache.addAll(Array.from(urls));
}

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(VERSION).then(function (cache) {
      return cache.addAll(SHELL).then(function () {
        return precache(cache).catch(function () {});
      });
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); })
      );
    }).then(function () {
      return self.clients.claim();
    })
  );
});

// Keep the cache from growing without limit: drop the oldest files when it is full.
async function trim(cache) {
  const keys = await cache.keys();
  if (keys.length <= MAX_ENTRIES) return;
  const drop = keys.slice(0, keys.length - MAX_ENTRIES);
  await Promise.all(drop.map(function (req) { return cache.delete(req); }));
}

self.addEventListener("fetch", function (event) {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;      // fonts, translate, image hosts
  if (url.pathname.indexOf("/api/") === 0) return;      // live news feed stays online-only

  // Page loads: try the network first so new builds show up, else serve the cached shell.
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req, { cache: "no-store" }).then(function (res) {
        const copy = res.clone();
        caches.open(VERSION).then(function (cache) { cache.put("/index.html", copy); });
        return res;
      }).catch(function () {
        return caches.match("/index.html").then(function (hit) {
          return hit || caches.match("/");
        });
      })
    );
    return;
  }

  // Scripts and styles: try the network first, so a new build shows up on the first
  // visit and old code can never win. Fall back to the cache when the phone is offline.
  // The "?v=" part of the address is skipped, so the cached copy is found offline.
  if (req.destination === "script" || req.destination === "style" || /\.(js|css)$/.test(url.pathname)) {
    const key = url.origin + url.pathname;
    event.respondWith(
      fetch(req, { cache: "no-store" }).then(function (res) {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(VERSION).then(function (cache) { cache.put(key, copy); });
        }
        return res;
      }).catch(function () {
        return caches.match(key);
      })
    );
    return;
  }

  // Everything else (pictures, data files): serve from the cache, and fill the cache
  // the first time a file is used.
  event.respondWith(
    caches.match(req).then(function (hit) {
      if (hit) return hit;
      return fetch(req).then(function (res) {
        if (res && res.ok && res.type === "basic") {
          const copy = res.clone();
          caches.open(VERSION).then(function (cache) {
            cache.put(req, copy).then(function () { return trim(cache); });
          });
        }
        return res;
      });
    })
  );
});
