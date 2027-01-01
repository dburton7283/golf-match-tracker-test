// Network-first navigation when online; a complete, versioned offline shell remains available.
const VERSION='1.0.0-rc.6';
const SCOPE=new URL(self.registration.scope);
const IS_TEST=SCOPE.pathname.split('/').includes('golf-match-tracker-test');
const PREFIX=IS_TEST?'gmt-isolated-test-':'gmt-isolated-'+encodeURIComponent(SCOPE.pathname)+'-';
const CACHE=PREFIX+'1-0-0-rc6';
const FILES=['./','./index.html','./qr-encoder.js','./group-import.js?v=100rc6','./group-import.js','./manifest.webmanifest','./golf-uat-icon-192.png','./golf-uat-icon-512.png'];
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 // Bypass HTTP cache when populating the new release's offline shell.
 try{await cache.addAll(FILES.map(path=>new Request(new URL(path,SCOPE),{cache:'reload'})));
 const html=await (await cache.match(new URL('./index.html',SCOPE))).text();
 if(!html.includes('Version 1.0 • RC6 •')||!html.includes('group-import.js?v=100rc6'))throw Error('Incomplete release deployment');
 const group=await (await cache.match(new URL('./group-import.js?v=100rc6',SCOPE))).text();
 if(!group.startsWith('// Release '+VERSION))throw Error('Incomplete group sharing script');
 await self.skipWaiting();}catch(err){await caches.delete(CACHE);throw err;}
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)));
 await self.clients.claim();
})()));
self.addEventListener('message',event=>{if(event.data?.type==='GMT_GET_VERSION')event.source?.postMessage({type:'GMT_VERSION',version:VERSION});});
self.addEventListener('fetch',event=>{
 const request=event.request;
 if(request.method!=='GET'||!request.url.startsWith(self.registration.scope))return;
 event.respondWith((async()=>{
 const cache=await caches.open(CACHE);
 if(request.mode==='navigate'){
  // Prefer the current deployment, even for an existing home-screen shortcut.
  const abort=new AbortController(),timer=setTimeout(()=>abort.abort(),5000);
  try{const response=await fetch(request,{cache:'no-store',signal:abort.signal});if(response.ok)return response;}catch{}finally{clearTimeout(timer)}
  return (await cache.match(new URL('./index.html',SCOPE)))||Response.error();
 }
 // Scripts are versioned in HTML. Offline requests use files from this release.
 return (await cache.match(request))||fetch(request);
 })());
});
