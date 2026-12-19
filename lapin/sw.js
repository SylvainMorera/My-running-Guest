// Service worker de Lapin Runner : le jeu s'ouvre sans connexion une fois installé.
// Stratégie « cache d'abord, mise à jour en arrière-plan ».
// Incrémenter VERSION à chaque modification d'un fichier du jeu.
// Le site héberge d'autres apps sur la même origine : on ne supprime QUE les caches « lapin-runner-* ».
var VERSION = 'lapin-runner-v1';
var FICHIERS = ['./', './index.html', './manifest.webmanifest',
  './icons/icon-180.png', './icons/icon-192.png', './icons/icon-512.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) {
    return c.addAll(FICHIERS.map(function (f) { return new Request(f, { cache: 'reload' }); }));
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (cles) {
    return Promise.all(cles.filter(function (k) { return k.indexOf('lapin-runner-') === 0 && k !== VERSION; })
      .map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  var url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return;
  var base = new URL('./', self.location).pathname;
  if (url.pathname.indexOf(base) !== 0) return;
  e.respondWith(caches.open(VERSION).then(function (cache) {
    return cache.match(e.request, { ignoreSearch: true }).then(function (enCache) {
      var reseau = fetch(e.request).then(function (rep) {
        if (rep && rep.ok && url.search === '') cache.put(e.request, rep.clone());
        return rep;
      }).catch(function () {
        return enCache || (e.request.mode === 'navigate' ? cache.match('./') : Response.error());
      });
      if (enCache) { e.waitUntil(reseau.catch(function () {})); return enCache; }
      return reseau;
    });
  }));
});
