// Name of the cache
const CACHE_NAME = "appV1";

// Files to pre-cache
const urlsToCache = [
  "/",
  "/index.html",
  "/index.css",
  "/static/js/main.*.js",
  "/static/css/main.*.css",
  "/static/media/banner.8e687823b1422880cc3f.mp4",
];

// 🧩 INSTALL EVENT: pre-cache core files
self.addEventListener("install", (event) => {
  console.log("🟢 Service Worker: Installing...");

  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log("🟢 Service Worker: Caching app shell");
      return Promise.all(
        urlsToCache.map((url) =>
          cache.add(url).catch((err) => console.warn("❌ Cache failed:", url, err))
        )
      );
    })
  );
});

// 🧹 ACTIVATE EVENT: cleanup old caches
self.addEventListener("activate", (event) => {
  console.log("🟢 Service Worker: Activated");

  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((name) => name !== CACHE_NAME)
          .map((name) => caches.delete(name))
      );
    })
  );
});

// ⚡ FETCH EVENT: serve cached files + special API caching
self.addEventListener("fetch", (event) => {
  const requestUrl = new URL(event.request.url);

  // Cache avatar images from DiceBear API
  if (
    requestUrl.origin === "https://api.dicebear.com" &&
    requestUrl.pathname.startsWith("/5.x/initials/svg")
  ) {
    event.respondWith(
      caches.open("user-image-cache").then((cache) => {
        return cache.match(event.request).then((response) => {
          return (
            response ||
            fetch(event.request).then((networkResponse) => {
              cache.put(event.request, networkResponse.clone());
              return networkResponse;
            })
          );
        });
      })
    );
    return; // ✅ Important: stop here for this case
  }

  // Serve from cache when offline
  if (!navigator.onLine) {
    event.respondWith(
      caches.match(event.request).then((response) => {
        return response || fetch(event.request);
      })
    );
  }
});
