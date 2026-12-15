const CACHE = "social-maker-shell-v5";
const SHELL = ["./", "./index.html", "./social-maker.css"];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys
          .filter(key => (key.startsWith("strayd-stage1-shell-") || key.startsWith("social-maker-shell-")) && key !== CACHE)
          .map(key => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);

  if (request.method !== "GET" || url.origin !== self.location.origin) return;

  const isAppShell =
    request.mode === "navigate" ||
    url.pathname.endsWith("/index.html") ||
    url.pathname.endsWith("/");

  event.respondWith(
    fetch(request, { cache: isAppShell ? "no-cache" : "default" })
      .then(response => {
        if (!response.ok) return response;
        return caches.open(CACHE).then(cache =>
          cache.put(isAppShell ? "./index.html" : request, response.clone())
            .then(() => response)
        );
      })
      .catch(() => caches.match(isAppShell ? "./index.html" : request)
        .then(hit => hit || caches.match("./index.html")))
  );
});
