const CACHE="myphotos-v4";
const FILES=["./","./index.html","./styles.css","./app.js","./config.js","./manifest.webmanifest","./assets/icon.svg"];
self.addEventListener("install",event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(FILES);await self.skipWaiting()})()));
self.addEventListener("activate",event=>event.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)));await self.clients.claim()})()));
self.addEventListener("fetch",event=>{
 const url=new URL(event.request.url);
 if(event.request.method!=="GET"||url.hostname==="www.googleapis.com"||url.hostname==="accounts.google.com")return;
 event.respondWith((async()=>{
  try{
   const response=await fetch(event.request);
   if(response.ok&&url.origin===self.location.origin){const cache=await caches.open(CACHE);cache.put(event.request,response.clone())}
   return response;
  }catch(error){
   const cached=await caches.match(event.request);
   if(cached)return cached;
   throw error;
  }
 })());
});