const scope = new URL(self.registration.scope);
const prefix = 'lever-studio-' + scope.pathname + '-';
const cacheName = prefix + 'f5be87800051d1';
const inventory = ["art/spoon.webp","art/workshop.webp","assets/Challenges-BSSoOXj3.js","assets/Gallery-CmqdgcDw.js","assets/MechanismArt-BmPOAZAK.js","assets/Notebook-8eDC_Rqv.js","assets/apparatus-Crcu7v89.js","assets/check-Bw_uN9zZ.js","assets/index-CmVEqBb6.js","assets/index-TtUbO4Qp.css","fonts/Apache-2.0.txt","fonts/Noto-LICENSE.txt","fonts/Open-Sans-LICENSE.txt","fonts/sans-semibold.woff","fonts/sans.woff","fonts/serif-italic.woff","fonts/serif.woff","index.html","sakura.svg"];
const shell = new URL('index.html', scope).href;

self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName)
    .then(cache => cache.addAll(inventory.map(path => new Request(new URL(path, scope), { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(key => key.startsWith(prefix) && key !== cacheName).map(key => caches.delete(key)),
  )).then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== scope.origin || !url.pathname.startsWith(scope.pathname)) return;
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).catch(async () => (await (await caches.open(cacheName)).match(shell)) || Response.error()));
    return;
  }
  event.respondWith(caches.open(cacheName).then(async cache => (await cache.match(request)) || fetch(request)));
});
