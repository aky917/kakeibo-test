/* kakeibo service worker（版数はビルド時に APP_VERSION と揃える） */
const VERSION='4.0.0',CACHE='kakeibo-'+VERSION,LIB='kakeibo-lib';
const SHELL=['./kakeibo.html','./manifest.webmanifest','./icons/apple-touch-icon.png','./icons/icon-192.png','./icons/icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('kakeibo-')&&k!==CACHE&&k!==LIB)await caches.delete(k);await self.clients.claim()})())});
self.addEventListener('message',e=>{if(e.data==='SKIP_WAITING')self.skipWaiting()});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(/(^|\.)(cdnjs\.cloudflare\.com|cdn\.jsdelivr\.net)$/.test(u.hostname)){e.respondWith(caches.open(LIB).then(async c=>{const hit=await c.match(r);if(hit)return hit;const res=await fetch(r);if(res.ok)c.put(r,res.clone());return res}));return}
 if(u.origin!==location.origin)return;
 if(r.mode==='navigate'){e.respondWith((async()=>{try{const res=await fetch(r);if(res.ok)(await caches.open(CACHE)).put('./kakeibo.html',res.clone());return res}catch(err){return (await caches.match('./kakeibo.html'))||Response.error()}})());return}
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(h=>h||fetch(r)))});
