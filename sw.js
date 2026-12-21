const CACHE = 'orbit-hopper-v3';

const FILES = [
    './',
    'index.html',
    'css/style.css',
    'js/core.js',
    'js/game.js',
    'js/input.js',
    'js/update.js',
    'js/render.js',
    'js/shop.js',
    'js/main.js',
    'manifest.webmanifest',
    'icons/icon-192.png',
    'icons/icon-512.png'
];

self.addEventListener('install', e => {
    e.waitUntil(
        caches.open(CACHE).then(cache => cache.addAll(FILES))
    );
    self.skipWaiting();
});

self.addEventListener('activate', e => {
    e.waitUntil(
        caches.keys().then(keys => {
            const oldCaches = keys.filter(
                k => k.startsWith('orbit-hopper-') && k !== CACHE
            );

            return Promise.all(
                oldCaches.map(k => caches.delete(k))
            );
        }).then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', e => {
    if (
        e.request.method !== 'GET' ||
        new URL(e.request.url).origin !== location.origin
    ) return;

    const opened = caches.open(CACHE);
    let refresh;

    e.respondWith(
        opened.then(async cache => {
            const hit = await cache.match(e.request);
            const net = refresh = fetch(e.request).then(res => {
                if (res.ok) return cache.put(e.request, res.clone()).then(() => res);
                return res;
            }).catch(() => hit);
            return hit || net;
        })
    );
    e.waitUntil(opened.then(() => new Promise(r => setTimeout(r))).then(() => refresh));
});
