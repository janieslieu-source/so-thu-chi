// Có mạng: luôn lấy bản mới nhất. Mất mạng: dùng bản đã lưu sẵn.
const CACHE="so-thu-chi-v7";
const CORE=["./","./index.html","./manifest.json","./icon-192.png","./icon-512.png","./apple-touch-icon.png","./xlsx.bundle.js"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const req=e.request;if(req.method!=="GET")return;
  e.respondWith(fetch(req,{cache:"no-cache"}).then(r=>{
    if(r.ok&&new URL(req.url).origin===location.origin){const cp=r.clone();caches.open(CACHE).then(c=>c.put(req,cp))}
    return r;
  }).catch(()=>caches.match(req,{ignoreSearch:true}).then(hit=>hit||caches.match("./index.html"))));
});
