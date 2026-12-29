// Uygulama internetsiz de açılsın. FILES ve sürüm derlemede yazılır (scripts/web/finish.mjs).
const FILES = ['./', '_expo/static/js/web/index-63e4284e8514bb57fbb9b0525498a58a.js', 'dosya/Feather.ca4b48e04dc1ce10bfbddb262c8b835f.ttf', 'dosya/down.5d3a5c3005bed13682ef9f27207b2019.png', 'dosya/next.5cd69239c26b01e3a70a5b852b034f8e.png', 'dosya/previous.87e5b6811f7ec9c6b4991b334b565992.png', 'dosya/up.09f8dc4c9ffd6c59e9884027c5008080.png', 'ekle.css?v=f794b61b', 'ekle.js?v=e8e3478e', 'google.html', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
const CACHE = 'hedefapp-d9ae29edf5';

self.addEventListener('install', (e) => {
    e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
    e.waitUntil(caches.keys()
        .then(keys => Promise.all(keys.filter(k => k.startsWith('hedefapp-') && k !== CACHE).map(k => caches.delete(k))))
        .then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
    const { request } = e;
    if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
    if (request.mode === 'navigate') {
        // Sayfa önce ağdan: yeni sürüm hemen gelir. 4 saniyede gelmezse ya da bağlantı yoksa kayıtlı olan açılır
        const saved = () => caches.match('./', { cacheName: CACHE });
        e.respondWith(fetch(request, { signal: AbortSignal.timeout(4000) }).then(r => (r.ok ? r : saved().then(s => s ?? r)), saved));
        return;
    }
    // Önbellek her sürümde baştan kurulur, kayıtlı dosya o sürümündür
    e.respondWith(caches.match(request, { cacheName: CACHE }).then(r => r ?? fetch(request)));
});
