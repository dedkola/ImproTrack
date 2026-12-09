// The page registers this worker as /sw.js?v=<build id>, so every deploy
// installs a fresh worker with its own caches and drops the old ones.
const BUILD_VERSION =
  new URL(self.location.href).searchParams.get("v") || "dev";
const CACHE_VERSION = `improtrack-${BUILD_VERSION}`;
const CORE_CACHE = `${CACHE_VERSION}-core`;
const RUNTIME_CACHE = `${CACHE_VERSION}-runtime`;
const MAX_RUNTIME_ENTRIES = 150;
// Keep the install small: the offline page, the app entry points and icons.
// Screenshots and other pages are cached at runtime once visited.
const CORE_ASSETS = [
  "/",
  "/offline",
  "/dashboard",
  "/manifest.webmanifest",
  "/favicon.ico",
  "/apple-icon.png",
  "/icon.svg",
  "/icon-192.png",
  "/icon-512.png",
  "/logo.svg",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CORE_CACHE)
      // Cache assets one by one: a single failed request must not abort the
      // whole install the way cache.addAll() would.
      .then((cache) =>
        Promise.allSettled(CORE_ASSETS.map((asset) => cache.add(asset))),
      )
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  const currentCaches = new Set([CORE_CACHE, RUNTIME_CACHE]);

  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => !currentCaches.has(key))
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

async function putInRuntimeCache(request, response) {
  const cache = await caches.open(RUNTIME_CACHE);
  await cache.put(request, response);

  // Evict the oldest entries (keys() is in insertion order).
  const keys = await cache.keys();
  const overflow = keys.length - MAX_RUNTIME_ENTRIES;
  if (overflow > 0) {
    await Promise.all(keys.slice(0, overflow).map((key) => cache.delete(key)));
  }
}

self.addEventListener("fetch", (event) => {
  const { request } = event;

  if (request.method !== "GET") {
    return;
  }

  const url = new URL(request.url);

  if (url.origin !== self.location.origin) {
    return;
  }

  if (request.mode === "navigate") {
    event.respondWith(handleNavigationRequest(request));
    return;
  }

  if (
    request.destination === "style" ||
    request.destination === "script" ||
    request.destination === "worker" ||
    request.destination === "font" ||
    request.destination === "image" ||
    url.pathname.startsWith("/_next/")
  ) {
    event.respondWith(handleStaticRequest(request));
    return;
  }

  event.respondWith(handleGenericRequest(request));
});

async function handleNavigationRequest(request) {
  try {
    const response = await fetch(request);

    if (response.ok) {
      await putInRuntimeCache(request, response.clone());
    }

    return response;
  } catch {
    const cachedResponse = await caches.match(request);

    if (cachedResponse) {
      return cachedResponse;
    }

    return (
      (await caches.match("/offline")) ||
      new Response("Offline", {
        status: 503,
        statusText: "Offline",
        headers: {
          "Content-Type": "text/plain; charset=utf-8",
        },
      })
    );
  }
}

async function handleStaticRequest(request) {
  const cachedResponse = await caches.match(request);

  if (cachedResponse) {
    return cachedResponse;
  }

  const response = await fetch(request);

  if (response.ok) {
    await putInRuntimeCache(request, response.clone());
  }

  return response;
}

async function handleGenericRequest(request) {
  try {
    const response = await fetch(request);

    if (response.ok) {
      await putInRuntimeCache(request, response.clone());
    }

    return response;
  } catch {
    const cachedResponse = await caches.match(request);

    if (cachedResponse) {
      return cachedResponse;
    }

    return Response.error();
  }
}
