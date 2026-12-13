const C='skyline-v1',S=['./','./index.html','./manifest.webmanifest'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(S))));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
if(u.origin!==location.origin)return;
e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)));});
