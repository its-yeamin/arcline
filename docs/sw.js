const name='arcline-dace4aae73ae',files=["./","app.js","app.webmanifest","bvh-license.txt","icon192.png","icon512.png","index.html","style.css","three-license.txt","tubes.wasm"]
self.addEventListener('install',e=>e.waitUntil(caches.open(name).then(c=>c.addAll(files.map(path=>new Request(new URL(path,self.registration.scope),{cache:'reload'}))))))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('arcline-')&&k!==name).map(k=>caches.delete(k)))).then(()=>clients.claim())))
self.addEventListener('fetch',e=>{
 if(e.request.method==='GET' && new URL(e.request.url).origin===location.origin)
 e.respondWith(caches.open(name).then(async c=>await c.match(e.request,{ignoreSearch:true})||fetch(e.request)))
})
