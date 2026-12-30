// Toulání – offline: aplikace se uloží do telefonu, počasí a mapy jdou z internetu.
const V = 'toulani-v10';
const SHARE = 'toulani-share';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png', './vendor/qrcode.mjs', './vendor/leaflet/leaflet.js', './vendor/leaflet/leaflet.css', './vendor/leaflet/images/layers.png', './vendor/leaflet/images/layers-2x.png',
  ...['kpr.jpg', 'kpr2.png', 'poloha.jpg', 'krev.jpg', 'kotnik.png', 'puchyr.png', 'zima.jpg', 'uzeh.jpg', 'klis.jpg', 'klis2.png', 'zmije.jpg', 'signal.jpg', 'kolo.jpg'].map(f => './img/' + f)];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V && x !== SHARE).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  // Soubor sdílený z jiné aplikace (Android: Sdílet → Toulání). iPhone tohle webovým aplikacím nedovoluje.
  if (e.request.method === 'POST' && u.origin === location.origin && u.pathname.endsWith('/share-target')) {
    e.respondWith((async () => {
      try {
        const form = await e.request.formData();
        const cache = await caches.open(SHARE);
        let i = 0;
        for (const f of form.getAll('file')) {
          if (!f || typeof f === 'string') continue;
          await cache.put(`shared-${Date.now()}-${i++}`, new Response(f, { headers: { 'Content-Type': f.type || 'application/octet-stream', 'X-Name': encodeURIComponent(f.name || 'soubor') } }));
        }
      } catch (err) { /* nic, aplikace se otevře bez souboru */ }
      return Response.redirect('./index.html?shared=1', 303);
    })());
    return;
  }
  if (e.request.method !== 'GET') return;
  // API (počasí, Gemini…) vždy z internetu
  if (/open-meteo|googleapis\.com\/v1|generativelanguage/.test(u.href)) return;
  // aplikace: nejdřív síť (ať máš novou verzi), bez signálu z mezipaměti
  if (u.origin === location.origin) {
    e.respondWith(fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); caches.open(V).then(x => x.put(e.request, c)); } return r; })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./index.html'))));
    return;
  }
  // písma Google: z mezipaměti
  if (/fonts\.(googleapis|gstatic)\.com/.test(u.host)) {
    e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(n => { const c = n.clone(); caches.open(V).then(x => x.put(e.request, c)); return n; })));
  }
});
