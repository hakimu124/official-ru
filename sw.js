const CACHE_NAME = 'hakimu-portfolio-v1';
const ASSETS_TO_CACHE = [
    '/',
    '/index.html',
    '/manifest.json',
    '/assets/images/logo.png',
    '/assets/images/profile.jpg',
    '/assets/images/gallery-1.jpg',
    '/assets/images/gallery-2.jpg',
    '/css/style.css',
    '/js/main.js',
    '/js/particles.js',
    '/js/sw-register.js'
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            return cache.addAll(ASSETS_TO_CACHE);
        })
    );
});

self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request).then((response) => {
            return response || fetch(event.request);
        })
    );
});
