/* Isolated M²StageView V161 beta shell; no user data cached. */
const CACHE = 'm2stageview-v161-beta-1';
const ASSETS = ['./','./index.html','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)));
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names=await caches.keys();
    await Promise.all(names.filter(n=>n.startsWith('m2stageview-v161-beta-')&&n!==CACHE)
      .map(n=>caches.delete(n)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const request=event.request;
  if(request.method!=='GET')return;
  const url=new URL(request.url);
  const scope=new URL(self.registration.scope);
  if(url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname))return;
  event.respondWith((async()=>{
    const cached=await caches.match(request,{ignoreSearch:true});
    if(cached)return cached;
    try{return await fetch(request)}
    catch(error){
      if(request.mode==='navigate'){
        const fallback=await caches.match(new URL('./index.html',scope).href);
        if(fallback)return fallback;
      }
      throw error;
    }
  })());
});
