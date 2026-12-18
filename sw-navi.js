const CACHE_NAME='teknomb-navi-shell-v2';
const SHELL=['/navigasyon.html','/assets/site-shell.css?v=4','/assets/site-shell.js?v=4','/navi.webmanifest'];
self.addEventListener('install',event=>{event.waitUntil((async()=>{const cache=await caches.open(CACHE_NAME);await Promise.allSettled(SHELL.map(url=>cache.add(url)));await self.skipWaiting()})())});
self.addEventListener('activate',event=>{event.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(k=>k.startsWith('teknomb-navi-')&&k!==CACHE_NAME).map(k=>caches.delete(k)));await self.clients.claim()})())});
self.addEventListener('fetch',event=>{const req=event.request;if(req.method!=='GET')return;const url=new URL(req.url);
if(url.hostname==='unpkg.com'&&url.pathname.includes('/leaflet@')){event.respondWith((async()=>{const cache=await caches.open(CACHE_NAME);const cached=await cache.match(req);if(cached)return cached;const response=await fetch(req);if(response.ok)cache.put(req,response.clone());return response})());return}
if(url.origin===self.location.origin&&req.mode==='navigate'){event.respondWith((async()=>{try{const response=await fetch(req);const cache=await caches.open(CACHE_NAME);cache.put('/navigasyon.html',response.clone());return response}catch(e){return (await caches.match('/navigasyon.html'))||Response.error()}})());return}
if(url.origin===self.location.origin&&SHELL.includes(url.pathname+url.search)){event.respondWith(caches.match(req).then(cached=>cached||fetch(req)))}
});
