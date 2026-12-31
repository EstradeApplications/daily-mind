const CACHE="daily-mind-v52";
const FILES=["./","./index.html","./style.css?v=51","./game.js?v=52","./manifest.json?v=21","./icons/bulb.svg?v=6"];
self.addEventListener("install",event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith("daily-mind-")&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",event=>{
  if(event.request.method!=="GET")return;
  const requestUrl=new URL(event.request.url);
  if(requestUrl.origin!==self.location.origin)return;
  event.respondWith((async()=>{
    try{
      const response=await fetch(event.request);
      if(response.ok&&response.type==="basic"){
        const cache=await caches.open(CACHE);
        await cache.put(event.request.mode==="navigate"?"./index.html":event.request,response.clone());
      }
      return response;
    }catch(error){
      const cached=await caches.match(event.request.mode==="navigate"?"./index.html":event.request);
      return cached||Response.error();
    }
  })());
});
