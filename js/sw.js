// Service worker: caches the game files so it can run offline once installed.
// Change CACHE (e.g. v2) whenever you update the game files.
const CACHE = 'orbit-hopper-v1';
const FILES = ['./', 'index.html', 'css/style.css', 'js/core.js', 'js/game.js', 'js/input.js',
  'js/update.js', 'js/render.js', 'js/shop.js', 'js/main.js', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
