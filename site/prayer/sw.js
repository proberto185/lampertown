/* Prayer Ledger offline support: keeps the app and its art on the device so it opens with no internet.
   The app's pages and art are served from this cache first and refreshed in the background;
   /api calls and sign-in always go to the network. Bump VERSION when files here change. */
const VERSION = 'prayer-v1';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 
  'art/backdrop.jpg', 'art/praying-hands.webp', 'art/answered.webp', 'art/flourish.webp', 'art/parchment.jpg',
  'art/icon-180.png', 'art/icon-192.png', 'art/icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(ks => Promise.all(ks.filter(k => k.startsWith('prayer-') && k !== VERSION).map(k => caches.delete(k))))
  .then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.pathname.startsWith('/api/')) return;
  const ours = url.origin === location.origin && (url.pathname.startsWith('/prayer/'));
  const fonts = /^fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (!ours && !fonts) return;
  e.respondWith(caches.open(VERSION).then(async c => {
    const hit = await c.match(req, {ignoreSearch: ours});
    const net = fetch(req).then(r => { if (r.ok || r.type === 'opaque') c.put(req, r.clone()); return r; }).catch(() => null);
    if (hit) { e.waitUntil(net); return hit; }
    return (await net) || (req.mode === 'navigate' ? c.match('index.html') : Response.error());
  }));
});
