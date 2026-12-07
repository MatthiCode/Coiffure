/* Service worker : met l'application en cache pour un usage hors ligne.
 * Les fichiers de l'app sont servis « réseau d'abord » (toujours à jour quand on est connecté),
 * les ressources externes (module de détection, polices) « cache d'abord ». */
var CACHE = 'coiffure-academie-v5';
var SHELL = [
  './', 'index.html', 'css/style.css', 'manifest.webmanifest', 'icons/favicon.svg', 'icons/logo-pink.svg', 'icons/logo-green.svg', 'icons/icon-192.png',
  'vendor/gsap.min.js', 'vendor/ScrollTrigger.min.js', 'vendor/SplitText.min.js', 'vendor/lenis.min.js',
  'vendor/fonts/maven-pro-latin-400-normal.woff2', 'vendor/fonts/maven-pro-latin-500-normal.woff2', 'vendor/fonts/maven-pro-latin-600-normal.woff2',
  'js/store.js', 'js/ui.js', 'js/icons.js', 'js/glossary.js', 'js/data/glossaire.js', 'js/data/tutos.js', 'js/diagrams.js', 'js/grip-analysis.js', 'js/analyzer.js', 'js/motion.js', 'js/app.js',
  'js/data/coupes.js', 'js/data/couleur.js', 'js/data/cheveux.js', 'js/data/ciseaux.js',
  'js/views/home.js', 'js/views/coupes.js', 'js/views/couleur.js', 'js/views/cheveux.js', 'js/views/ciseaux.js'
];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SHELL); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  var url = new URL(e.request.url);
  var sameOrigin = url.origin === self.location.origin;
  if (sameOrigin) {
    e.respondWith(fetch(e.request).then(function (res) {
      var copy = res.clone();
      caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
      return res;
    }).catch(function () {
      return caches.match(e.request, { ignoreSearch: true }).then(function (r) { return r || caches.match('index.html'); });
    }));
  } else {
    e.respondWith(caches.match(e.request).then(function (cached) {
      return cached || fetch(e.request).then(function (res) {
        if (res.ok || res.type === 'opaque') {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
        }
        return res;
      });
    }));
  }
});
