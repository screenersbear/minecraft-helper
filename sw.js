// Service worker: keeps a copy of every file on the phone, so the guide opens without the internet.
// tools/stamp-sw.mjs fills in the cache name and the file list (npm run build). Don't edit those two lines by hand.
const CACHE_NAME = 'guide-1b908337aa';
const FILES = ["./","app-new.js","app-old.js","data/addons/index.json","data/addons/the-bloop/pack.json","data/book.json","data/builds.json","data/challenges.json","data/guides.json","data/nicknames.json","data/tricks.json","fonts/monocraft-400.woff2","fonts/monocraft-700.woff2","images/build-blocks.png","images/dirt.png","images/icon-180.png","images/icon-192.png","images/icon-512.png","images/icon-maskable-512.png","images/items.png","index.html","manifest.webmanifest","styles/addons.css","styles/art-edit.css","styles/base.css","styles/builds.css","styles/buttons.css","styles/follow.css","styles/guide.css","styles/home.css","styles/lists.css","styles/make.css","styles/mine.css","styles/old-safari.css","styles/pages.css","styles/pixel.css","styles/shelf.css","styles/slots.css","styles/step-screen.css","styles/surprise.css","styles/tricks.css","styles/wide.css"];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      // Fresh from the site, not the browser's own cache: GitHub Pages lets browsers keep files for 10 minutes,
      // so a copy made just after a release could otherwise keep some of the old files under the new name.
      .then((cache) => cache.addAll(FILES.map((file) => new Request(file, { cache: 'reload' }))))
      .then(() => self.skipWaiting()),
  );
});

// A new version: throw away the old copies.
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});

// Saved copy first, the internet only for anything not saved.
self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith(
    caches
      .match(request, { ignoreSearch: true })
      .then((hit) => hit || (request.mode === 'navigate' ? caches.match('./') : null))
      .then((hit) => hit || fetch(request)),
  );
});
