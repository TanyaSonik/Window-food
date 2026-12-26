// сеть в приоритете, без интернета отдаём сохранённую копию
const CACHE='okno-7';
const FILES=['./','index.html','manifest.json','icon-192-v4.png','icon-512-v4.png','apple-touch-icon-v4.png','forest.jpg'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const own=new URL(e.request.url).origin===location.origin;
  e.respondWith(fetch(e.request,own?{cache:'no-cache'}:undefined).then(res=>{
    if(res.ok||res.type==='opaque'){const copy=res.clone();caches.open(CACHE).then(c=>c.put(e.request,copy))}
    return res;
  }).catch(()=>caches.match(e.request)));
});
