const N="mr-v1";
self.addEventListener("install",e=>{e.waitUntil(caches.open(N).then(c=>c.add("./")));self.skipWaiting()});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!="GET"||new URL(r.url).origin!=location.origin)return;
e.respondWith(fetch(r).then(x=>{if(x.ok){const c=x.clone();caches.open(N).then(h=>h.put(r,c))}return x}).catch(()=>caches.match(r,{ignoreSearch:true})))});
