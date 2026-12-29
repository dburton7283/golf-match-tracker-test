const IS_TEST=new URL(self.registration.scope).pathname.split('/').includes('golf-match-tracker-test');
const PREFIX=IS_TEST?'gmt-isolated-test-':'gmt-isolated-production-';
const CACHE=PREFIX+'1-0-0-rc3';
const FILES=['./','./index.html','./qr-encoder.js','./group-import.js?v=100rc3','./group-import.js','./manifest.webmanifest','./golf-icon-192-v2.png','./golf-icon-512-v2.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{if(event.request.method!=='GET'||!event.request.url.startsWith(self.registration.scope))return;event.respondWith(caches.open(CACHE).then(async cache=>{const hit=await cache.match(event.request);if(hit)return hit; if(event.request.mode==='navigate'){try{return await fetch(event.request)}catch{return (await cache.match('./index.html'))||Response.error()}}return fetch(event.request)}))});
