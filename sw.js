/* Subir el número de VERSION en cada publicación: es lo que dispara el aviso de versión nueva. */
const VERSION='volt-v7';
/* Las imágenes van aparte para no volver a bajarlas con cada versión; subir solo si cambian img/ o th/. */
const IMAGES='volt-img-v1';
/* './' es index.html (algunos servidores redirigen /index.html a /, y una redirección no sirve para abrir sin internet) */
const CORE=['./','manifest.webmanifest','ex.json','foods.json','recipes.json','sup.json','calorias.js','legal.js','vendor/supabase.js','icons/icon-192.png','icons/icon-512.png','icons/icon-maskable-512.png','icons/apple-touch-icon.png'];
/* Lector de códigos: misma dirección que ZX en index.html */
const ZX='https://cdn.jsdelivr.net/npm/@zxing/browser@0.2.1/umd/zxing-browser.min.js';

self.addEventListener('install',e=>e.waitUntil(caches.open(VERSION).then(c=>Promise.all([
 c.addAll(CORE.map(u=>new Request(u,{cache:'no-cache'}))),
 c.add(ZX).catch(()=>{})/* si el CDN falla, la app se instala igual y el lector se guarda al usarlo */]))));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith('volt-')&&k!==VERSION&&k!==IMAGES)await caches.delete(k);
 await self.clients.claim()})()));
self.addEventListener('message',e=>{if(e.data==='activar')self.skipWaiting()});

async function cacheFirst(req,name,save){
 const c=await caches.open(name),hit=await c.match(req);if(hit)return hit;
 const r=await fetch(req);if(save&&r.ok)await c.put(req,r.clone()).catch(()=>{});
 return r}
const ROOT=new URL('./',self.location).pathname;
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
 if(u.href===ZX)return e.respondWith(cacheFirst(ZX,VERSION,true));
 if(e.request.method!=='GET'||u.origin!==self.location.origin)return;
 const p=u.pathname;if(p.startsWith(ROOT+'api/'))return;
 if(e.request.mode==='navigate'){if(p===ROOT||p===ROOT+'index.html')e.respondWith(cacheFirst('./',VERSION));return}
 if(p.startsWith(ROOT+'img/')||p.startsWith(ROOT+'th/'))return e.respondWith(cacheFirst(e.request,IMAGES,true));
 e.respondWith(cacheFirst(e.request,VERSION))});
/* tocar la notificación de descanso vuelve a VOLT */
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window'}).then(l=>l[0]?l[0].focus():self.clients.openWindow('./')))});
