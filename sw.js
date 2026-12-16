/* Офлайн-режим: все файлы курса сохраняются на устройстве при первом открытии.
   После изменения файлов курса увеличьте номер версии ниже. */
var CACHE = 'espanol-v1';
var FILES = [
  './',
  './index.html',
  './manifest.json',
  "./css/style.css",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./js/data/a1a.js",
  "./js/data/a1b.js",
  "./js/data/a2a.js",
  "./js/data/a2b.js",
  "./js/data/b1a.js",
  "./js/data/b1b.js",
  "./js/data/core.js",
  "./js/data/exams.js",
  "./js/data/level0.js",
  "./js/engine.js",
  "./js/pages.js",
];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
/* Сначала из кэша (работает без интернета), в фоне — обновление с сервера */
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(function (c) {
    return c.match(e.request, { ignoreSearch: true }).then(function (hit) {
      var net = fetch(e.request).then(function (r) { if (r && r.ok) c.put(e.request, r.clone()); return r; }).catch(function () { return hit || (e.request.mode === 'navigate' ? c.match('./index.html') : undefined); });
      return hit || net;
    });
  }));
});
