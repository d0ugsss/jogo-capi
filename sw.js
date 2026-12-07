const CACHE = 'capi-mxde2df9';
const FILES = ["./","./assets/nunito-latin-wght-normal-BzFMHfZw.woff2","./assets/nunito-latin-ext-wght-normal-CXYtwYOx.woff2","./assets/index-DvxsWfv8.css","./assets/index-eNrjKBdS.js","./icons/apple-touch-icon.png","./icons/icon-192.png","./icons/icon-512.png","./icons/icon-maskable-512.png","./icons/icone.svg","./img/abertura.png","./img/capi-acerto.png","./img/capi-base.png","./img/capi-descanso.png","./img/capi-erro.png","./img/capi-nivel.png","./img/capi-ofensiva.png","./img/capi-pensando.png","./img/capi-preocupada.png","./img/capi-revisao.png","./img/capi-tchau.png","./img/menu-casos.png","./img/menu-ciclos.png","./img/menu-clinica.png","./img/menu-coletiva.png","./img/menu-fundamentos.png","./img/menu-gestao.png","./img/menu-medicacao.png","./img/menu-urgencia.png","./img/nivel-a.png","./img/nivel-b.png","./img/nivel-c.png","./img/nivel-d.png","./img/nivel-e.png","./img/nivel-f.png","./img/nivel-g.png","./img/nivel-h.png","./img/nivel-mestre.png","./manifest.webmanifest"];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  // Música: o navegador pede em pedaços (Range); deixa a rede e o cache HTTP cuidarem.
  if (req.headers.has('range') || new URL(req.url).pathname.includes('/musica/')) return;
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).catch(() => caches.match('./index.html').then((r) => r || caches.match('./'))));
    return;
  }
  e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((res) => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
    return res;
  }).catch(() => hit)));
});
