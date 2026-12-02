const CACHE='warlock-phone-preview-2';
const ROOT=new URL('./',self.location.href);
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','index.html','phone.css?v=2','phone.js?v=2','device.js?v=2','manifest.webmanifest'].map(x=>new URL(x,ROOT).href))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('warlock-phone-preview-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==ROOT.origin||r.headers.has('range'))return;
 e.respondWith(fetch(r).then(res=>{if(res.ok){const copy=res.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(r,copy)))}return res}).catch(async()=>await caches.match(r,{cacheName:CACHE})||(r.mode==='navigate'?await caches.match(new URL('./',ROOT),{cacheName:CACHE}):Response.error())));
});
