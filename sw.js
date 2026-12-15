// Changer RELEASE à chaque publication qui modifie un fichier précaché.
const RELEASE = '1.3.0';
const PREFIX = 'code-secret-heg-' + self.registration.scope;
const CACHE = PREFIX + RELEASE;
const ASSETS = [
  './', './index.html', './style.css?v=97c6cd98', './pwa.css?v=1.3.0',
  './app.js', './engine.js', './controller.js', './pwa.js?v=1.3.0',
  './manifest.webmanifest', './assets/icon.svg', './assets/icon-192.png',
  './assets/icon-512.png', './assets/icon-maskable-512.png',
  './assets/apple-touch-icon.png', './assets/qr-code-secret.png'
];
const absolute = path => new URL(path, self.registration.scope).href;
const shell = absolute('./index.html');
const paths = new Map(ASSETS.map(path => [new URL(absolute(path)).pathname, absolute(path)]));
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(
    ASSETS.map(path => new Request(absolute(path), {cache:'reload'}))
  )));
  // Pas de skipWaiting : ne pas remplacer le moteur pendant une partie.
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(name => name.startsWith(PREFIX) && name !== CACHE).map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== new URL(self.registration.scope).origin) return;
  const key = paths.get(url.pathname);
  if (!key) return; // Aucun cache des autres projets hébergés sur ce domaine.
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    // L’URL du navigateur garde ses paramètres (dont test=1), même hors connexion.
    const cached = await cache.match(request.mode === 'navigate' && [absolute('./'), shell].includes(key) ? shell : key);
    return cached || fetch(request);
  })());
});
