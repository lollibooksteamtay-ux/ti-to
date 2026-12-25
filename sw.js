// Ma nguon: uu tien ban moi tren mang. Giong doc: dung ban da luu cho nhanh. Doi file thi tang so o C.
const C = 'tito-3', F = ['./', 'index.html', 'style.css', 'data.js', 'lines.js', 'engine.js', 'hero.js', 'sound.js', 'app.js', 'icon.svg', 'icon-512.png', 'manifest.webmanifest'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(F)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('tito-') && n !== C).map(n => caches.delete(n)))).then(() => self.clients.claim())));
// App goi 'giong' khi mo: tai san het giong doc de choi khong can mang.
self.addEventListener('message', e => { if (e.data !== 'giong') return;
  e.waitUntil((async () => { const c = await caches.open(C), l = await (await fetch('audio/list.json')).json();
    for (let i = 0; i < l.length; i += 8) await Promise.all(l.slice(i, i + 8).map(async f => { if (!(await c.match(f))) await c.add(f).catch(() => {}); })); })().catch(() => {})); });
self.addEventListener('fetch', e => { if (e.request.method !== 'GET') return;
  const net = () => fetch(e.request).then(r => { if (r.ok || r.type === 'opaque') { const k = r.clone(); caches.open(C).then(c => c.put(e.request, k)); } return r; });
  e.respondWith(/\/audio\/.*\.mp3$/.test(e.request.url) ? caches.match(e.request).then(r => r || net()) : net().catch(() => caches.match(e.request))); });
