import { defineConfig, type Plugin } from 'vite';
import preact from '@preact/preset-vite';
import { readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

// Gera o service worker com a lista de arquivos do build, para o app funcionar offline.
function serviceWorker(): Plugin {
  return {
    name: 'plantao-sw',
    apply: 'build',
    generateBundle(_opts, bundle) {
      const publicDir = join(process.cwd(), 'public');
      const walk = (dir: string): string[] =>
        readdirSync(dir).flatMap((f) => {
          const p = join(dir, f);
          return statSync(p).isDirectory() ? walk(p) : [relative(publicDir, p).split('\\').join('/')];
        });
      const files = ['./', ...Object.keys(bundle), ...walk(publicDir)]
        .filter((f) => f !== 'sw.js' && !f.endsWith('.map') && !f.startsWith('musica/'))
        .map((f) => (f === './' ? f : './' + f));
      const version = Date.now().toString(36);
      const code = `const CACHE = 'capi-${version}';
const FILES = ${JSON.stringify(files)};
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
`;
      this.emitFile({ type: 'asset', fileName: 'sw.js', source: code });
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [preact(), serviceWorker()],
  build: { target: 'es2020', sourcemap: false },
});
