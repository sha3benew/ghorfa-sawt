/* SEMSEM CHAT service worker — v1 (2026-12-28)
   شبكة أولًا لصفحات التطبيق: مفيش نسخة قديمة بتتخدم من الكاش.
   الكاش بيتستخدم بس لو النت قطع. */
const CACHE = 'samar-sw-v5';
const SHELL = ['./icon-samar-192.png', './icon-samar-512.png', './manifest.webmanifest'];

self.addEventListener('install', function (e) {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SHELL).catch(function () {}); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  const req = e.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // v582: ملف رقم البناء — شبكة دايمًا، ممنوع يتخزن في الكاش
  if (url.pathname.slice(-9) === '/app.html' || url.pathname.slice(-1) === '/') {
    e.respondWith(fetch(req, { cache: 'no-store' }).catch(function () { return caches.match(req); }));
    return;
  }
  if (url.pathname.slice(-12) === '/version.txt') {
    e.respondWith(fetch(req, { cache: 'no-store' }).catch(function () { return fetch(req); }));
    return;
  }

  const isDoc = req.mode === 'navigate' || (req.headers.get('accept') || '').indexOf('text/html') !== -1;

  if (isDoc) {
    // الشبكة الأول — لو فشلت نرجّع آخر نسخة من الكاش
    e.respondWith(
      fetch(req).then(function (res) {
        const copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); }).catch(function () {});
        return res;
      }).catch(function () {
        return caches.match(req).then(function (hit) { return hit || caches.match('./app.html'); });
      })
    );
    return;
  }

  // باقي الملفات: من الكاش لو موجود، وإلا من الشبكة
  e.respondWith(
    caches.match(req).then(function (hit) {
      if (hit) return hit;
      return fetch(req).then(function (res) {
        const copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); }).catch(function () {});
        return res;
      });
    }).catch(function () { return fetch(req); })
  );
});
