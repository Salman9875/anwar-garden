const C='anwar-6a9c679fd3';
const FILES=['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png', 'fonts/amiri-arabic-700-normal.woff2', 'fonts/amiri-latin-700-normal.woff2', 'fonts/baloo-bhaijaan-2-arabic-500-normal.woff2', 'fonts/baloo-bhaijaan-2-arabic-600-normal.woff2', 'fonts/baloo-bhaijaan-2-arabic-700-normal.woff2', 'fonts/baloo-bhaijaan-2-arabic-800-normal.woff2', 'fonts/baloo-bhaijaan-2-latin-500-normal.woff2', 'fonts/baloo-bhaijaan-2-latin-600-normal.woff2', 'fonts/baloo-bhaijaan-2-latin-700-normal.woff2', 'fonts/baloo-bhaijaan-2-latin-800-normal.woff2', 'fonts/lalezar-arabic-400-normal.woff2', 'fonts/lalezar-latin-400-normal.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);if(u.origin!==location.origin)return;
  if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put('./',cp));return r}).catch(()=>caches.match('./').then(r=>r||caches.match('index.html'))));return}
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
});
