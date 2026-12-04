/**
 * Service Worker for Manga Reader PWA
 * Handles: app shell caching, offline chapter images from IndexedDB, push notifications
 */

// Bumped for the unhashed-asset caching fix (icons/manifest were stuck
// cache-first). This MUST change whenever the shell assets below change,
// otherwise installed clients keep serving the old cached files.
const CACHE_NAME = 'manga-reader-v4-unhashed-fix';

// Only the navigation entry points are precached.
//
// Everything else — CSS, JS, icons, fonts — is emitted by Vite under
// /assets/ with a content hash, so its production filename is unknown here.
// Listing the unhashed source paths would precache files that production
// never requests. The fetch handler below is cache-first for all non-API
// GETs, so those hashed assets are cached on first load anyway, which is
// what actually makes the app work offline.
const APP_SHELL_ASSETS = [
  '/',
  '/index.html',
  '/login.html'
];

// ==================== INSTALL ====================

self.addEventListener('install', (event) => {
  console.log('[SW] Installing...');
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(APP_SHELL_ASSETS);
    }).then(() => self.skipWaiting())
  );
});

// ==================== ACTIVATE ====================

self.addEventListener('activate', (event) => {
  console.log('[SW] Activating...');
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((name) => name !== CACHE_NAME)
          .map((name) => caches.delete(name))
      );
    }).then(() => self.clients.claim())
  );
});

// ==================== FETCH ====================

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  // Skip non-GET requests
  if (event.request.method !== 'GET') return;

  // Skip socket.io and API mutation requests
  if (url.pathname.startsWith('/socket.io')) return;

  // Chapter images: check IndexedDB first (offline chapters)
  if (url.pathname.includes('/chapter-images/') || url.pathname.includes('/reader-images')) {
    event.respondWith(
      handleChapterImage(event.request)
    );
    return;
  }

  // Home's login (the way there and back, signing out): the server's, never from a cache
  if (url.pathname.startsWith('/_home/')) return;

  // API requests: network-first with cache fallback
  if (url.pathname.startsWith('/api/')) {
    event.respondWith(
      networkFirstWithCache(event.request)
    );
    return;
  }

  // HTML documents: network-first, cache only as an offline fallback.
  //
  // This MUST NOT be cache-first. The built HTML references Vite's
  // content-hashed assets (/assets/main-<hash>.js). Serving a stale cached
  // document after a rebuild points the browser at hashes that no longer
  // exist on disk — emptyOutDir has already deleted them — so the app loads
  // the old shell or breaks outright. Network-first means a rebuild is picked
  // up on the next load while offline still works from cache.
  if (event.request.mode === 'navigate' ||
      (event.request.headers.get('accept') || '').includes('text/html')) {
    event.respondWith(
      networkFirstWithCache(event.request)
    );
    return;
  }

  // Content-hashed assets (/assets/main-<hash>.js etc.): cache-first is safe,
  // the URL itself changes when the bytes change.
  if (url.pathname.startsWith('/assets/')) {
    event.respondWith(
      cacheFirstWithNetwork(event.request)
    );
    return;
  }

  // Everything else — /icon-192.png, /manifest.json, /favicon.svg, /fonts/* —
  // is UNHASHED: the URL stays the same when the bytes change. Cache-first
  // here is what kept installed PWAs showing the old icon after the rebrand.
  // Network-first so rebrands/deploys actually reach clients.
  event.respondWith(
    networkFirstWithCache(event.request)
  );
});

// ==================== CACHING STRATEGIES ====================

/**
 * Cache-first: try cache, fallback to network (for app shell)
 */
async function cacheFirstWithNetwork(request) {
  const cached = await caches.match(request);
  if (cached) return cached;

  try {
    const response = await fetch(request);
    if (response.ok) {
      const cache = await caches.open(CACHE_NAME);
      cache.put(request, response.clone());
    }
    return response;
  } catch (e) {
    // If offline and no cache, return a basic offline page
    if (request.destination === 'document') {
      const cached = await caches.match('/index.html');
      if (cached) return cached;
    }
    throw e;
  }
}

/**
 * Network-first with cache fallback (for API calls)
 */
async function networkFirstWithCache(request) {
  try {
    const response = await fetch(request);
    if (response.ok) {
      const cache = await caches.open(CACHE_NAME);
      cache.put(request, response.clone());
    }
    return response;
  } catch (e) {
    const cached = await caches.match(request);
    if (cached) return cached;

    // Offline and nothing cached for this exact URL. For a page navigation,
    // fall back to the cached app shell — the router runs client-side, so it
    // can still render the requested route. Returning the JSON below instead
    // would make the browser display raw JSON in place of the app.
    if (request.mode === 'navigate') {
      const shell = await caches.match('/index.html') || await caches.match('/');
      if (shell) return shell;
    }

    return new Response(JSON.stringify({ error: 'Offline' }), {
      status: 503,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}

/**
 * Handle chapter image requests — check IndexedDB cache first
 */
async function handleChapterImage(request) {
  // Try to get from IndexedDB offline cache
  try {
    const blob = await getImageFromIndexedDB(request.url);
    if (blob) {
      return new Response(blob, {
        headers: { 'Content-Type': blob.type || 'image/jpeg' }
      });
    }
  } catch (e) {
    // IndexedDB not available or no match, continue to network
  }

  // Fallback to network, then cache in regular cache
  try {
    const response = await fetch(request);
    return response;
  } catch (e) {
    return new Response('', { status: 503, statusText: 'Offline' });
  }
}

// ==================== IndexedDB Helpers (SW-side) ====================

const DB_NAME = 'manga-offline';
const DB_VERSION = 1;
const IMAGE_STORE = 'images';

function openDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = (e) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains(IMAGE_STORE)) {
        db.createObjectStore(IMAGE_STORE);
      }
      if (!db.objectStoreNames.contains('chapters')) {
        db.createObjectStore('chapters');
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function getImageFromIndexedDB(url) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(IMAGE_STORE, 'readonly');
    const store = tx.objectStore(IMAGE_STORE);
    const req = store.get(url);
    req.onsuccess = () => resolve(req.result || null);
    req.onerror = () => reject(req.error);
  });
}

// ==================== PUSH NOTIFICATIONS ====================

self.addEventListener('push', (event) => {
  console.log('[SW] Push received');
  let data = { title: 'Manga Reader', body: 'New chapter available!' };

  if (event.data) {
    try {
      data = event.data.json();
    } catch (e) {
      data.body = event.data.text();
    }
  }

  const options = {
    body: data.body,
    icon: '/icon-192.png',
    badge: '/icon-192.png',
    vibrate: [100, 50, 100],
    data: {
      mangaId: data.mangaId,
      url: data.url || '/'
    },
    actions: [
      { action: 'open', title: 'Open' },
      { action: 'dismiss', title: 'Dismiss' }
    ]
  };

  event.waitUntil(
    self.registration.showNotification(data.title, options)
  );

  // If auto-offline is enabled for this manga, trigger sync
  if (data.mangaId && data.autoOffline) {
    event.waitUntil(
      self.registration.sync.register(`auto-offline-${data.mangaId}`)
        .catch(() => { /* sync not supported */ })
    );
  }
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();

  if (event.action === 'dismiss') return;

  const urlToOpen = event.notification.data?.url || '/';

  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true })
      .then((clients) => {
        // Focus existing window if available
        for (const client of clients) {
          if (client.url.includes(self.location.origin)) {
            client.navigate(urlToOpen);
            return client.focus();
          }
        }
        // Open new window
        return self.clients.openWindow(urlToOpen);
      })
  );
});

// ==================== BACKGROUND SYNC ====================

self.addEventListener('sync', (event) => {
  if (event.tag.startsWith('auto-offline-')) {
    const mangaId = event.tag.replace('auto-offline-', '');
    event.waitUntil(syncOfflineChapters(mangaId));
  }
});

async function syncOfflineChapters(mangaId) {
  try {
    // Get auth token from IndexedDB (stored by the app)
    const db = await openDB();
    const tx = db.transaction('chapters', 'readonly');
    const store = tx.objectStore('chapters');
    const autoOfflineReq = store.get(`auto-offline-${mangaId}`);

    await new Promise((resolve, reject) => {
      autoOfflineReq.onsuccess = resolve;
      autoOfflineReq.onerror = reject;
    });

    if (!autoOfflineReq.result) return;

    // Notify any open client to handle the sync
    const clients = await self.clients.matchAll({ type: 'window' });
    for (const client of clients) {
      client.postMessage({
        type: 'sync-offline',
        mangaId
      });
    }
  } catch (e) {
    console.error('[SW] Sync failed:', e);
  }
}
