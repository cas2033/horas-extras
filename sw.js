const CACHE='horas-extras-offline-v18.6';
const SHELL=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png'];
const HOME=new URL('./',self.registration.scope), INDEX=new URL('index.html',HOME);
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('horas-extras-offline-')&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const request=event.request,url=new URL(request.url);
 if(request.method!=='GET'||url.origin!==HOME.origin||!url.pathname.startsWith(HOME.pathname))return;
 if(request.mode==='navigate'){
   if(url.pathname!==HOME.pathname&&url.pathname!==INDEX.pathname)return;
   event.respondWith(fetch(request).then(async response=>{if(response.ok){const cache=await caches.open(CACHE);await cache.put(INDEX.href,response.clone());}return response;}).catch(async()=>{const cache=await caches.open(CACHE);return (await cache.match(INDEX.href))||Response.error();}));
   return;
 }
 event.respondWith(caches.open(CACHE).then(async cache=>(await cache.match(request))||fetch(request)));
});
