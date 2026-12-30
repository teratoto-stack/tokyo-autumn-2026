const C="tokyo-winter-v1230f";const CORE=["./","manifest.webmanifest","icon-192.png","icon-180.png","trip.ics","https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.js"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(CORE.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("tokyo-winter-")&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);
 if(r.mode==="navigate"){e.respondWith(fetch(r).then(x=>{if(x.ok){const y=x.clone();caches.open(C).then(c=>c.put("./",y));}return x;}).catch(()=>caches.match("./")));return;}
 if(u.search.includes("u="))return;
 if(u.origin===location.origin||u.host==="cdnjs.cloudflare.com")e.respondWith(caches.match(r).then(m=>m||fetch(r)));});
