const C='anwar-2026-12-23e';
// the recordings live in their own store, so an update to the app doesn't download them again. Bump SC when a sound file changes
const SC='anwar-snd-1';
const FILES=['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png', 'fonts/amiri-arabic-700-normal.woff2', 'fonts/amiri-latin-700-normal.woff2', 'fonts/baloo-bhaijaan-2-arabic-500-normal.woff2', 'fonts/baloo-bhaijaan-2-arabic-600-normal.woff2', 'fonts/baloo-bhaijaan-2-arabic-700-normal.woff2', 'fonts/baloo-bhaijaan-2-arabic-800-normal.woff2', 'fonts/baloo-bhaijaan-2-latin-500-normal.woff2', 'fonts/baloo-bhaijaan-2-latin-600-normal.woff2', 'fonts/baloo-bhaijaan-2-latin-700-normal.woff2', 'fonts/baloo-bhaijaan-2-latin-800-normal.woff2', 'fonts/lalezar-arabic-400-normal.woff2', 'fonts/lalezar-latin-400-normal.woff2'];
// always fetch the files fresh, so a phone's own short-term cache can't hand back an old copy
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C&&k!==SC).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);if(u.origin!==location.origin)return;
  if(e.request.mode==='navigate'){e.respondWith(fetch(u.href,{cache:'no-store',redirect:'manual'}).then(r=>{if(r.ok){const cp=r.clone();e.waitUntil(caches.open(C).then(c=>c.put('./',cp)))}return r}).catch(()=>caches.match('./')));return}
  if(u.pathname.endsWith('/version.json')){e.respondWith(fetch(e.request));return}
  if(u.pathname.includes('/snd/')){e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{if(n.ok&&n.status===200){const cp=n.clone();e.waitUntil(caches.open(SC).then(c=>c.put(e.request,cp)))}return n})));return}
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
});
