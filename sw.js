const CACHE = 'dataquest-v4';
const ASSETS = [
  './',
  'index.html',
  'app.js',
  'manifest.json',
  'js/data.js',
  'js/state.js',
  'js/screens.js',
  'js/quiz.js',
  'js/notifications.js',
  'js/topics.js',
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
