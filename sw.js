/* Sahâbe Atlası · internetsiz çalışma.
   Sayfalar önce internetten, olmazsa kayıttan gelir. Diğer dosyalar kayıttan gelir, arkada yenilenir.
   Uydu ve harita görüntüleri kaydedilmez; internet yokken ülke sınırları görünür. */
const AD = 'isa-v3';
const KOK = new URL('./', self.location).pathname;
const ILK = ['./', 'kutuphane/leaflet.css', 'kutuphane/leaflet.js', 'kutuphane/leaflet-gesture-handling.min.css',
  'kutuphane/leaflet-gesture-handling.min.js', 'kutuphane/sinir.js', 'kutuphane/sayfa.css', 'kutuphane/sayfa.js', 'kutuphane/atlas.css?v=3', 'kutuphane/tema.js?v=3', 'kutuphane/ar.js?v=3', 'kutuphane/ogren.js?v=3', 'site.webmanifest', 'icon-192.png', 'favicon-32.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(AD).then(c => c.addAll(ILK.map(u => new Request(u, {cache: 'no-cache'}))))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(L => Promise.all(L.filter(x => x.startsWith('isa-') && x !== AD).map(x => caches.delete(x)))).then(() => self.clients.claim())));
async function indir(k) {
  const r = await fetch(k, {cache: 'no-cache'});
  if (r.ok && !r.redirected) (await caches.open(AD)).put(k, r.clone()).catch(() => {});
  return r;
}
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || !u.pathname.startsWith(KOK)) return;
  const k = u.origin + u.pathname + (/^\?v=/.test(u.search) ? u.search : '');
  e.respondWith((async () => {
    const c = await caches.open(AD), eski = await c.match(k);
    if (e.request.mode === 'navigate') {
      const yeni = indir(k);
      try {
        return await (eski ? Promise.race([yeni, new Promise((_, h) => setTimeout(() => h(new Error('yavaş')), 3500))]) : yeni);
      } catch (x) { yeni.catch(() => {}); return eski || (await c.match(new URL('./', self.location).href)) || Response.error(); }
    }
    if (eski) { e.waitUntil(indir(k).catch(() => {})); return eski; }
    return indir(k);
  })());
});
