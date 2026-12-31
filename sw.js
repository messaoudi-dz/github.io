const C='shahadati-v4';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(async c=>{for(const u of ['./','./index.html'])if(!await c.match(u))await c.add(u).catch(()=>{})}))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('shahadati-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 const font=u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com';
 if(r.method!=='GET'||(!font&&u.origin!==location.origin))return;
 // فحص التحديث وتحميله يذهبان إلى الشبكة دون لمس النسخة المثبتة
 if(r.cache==='no-store'||r.cache==='reload')return;
 // فتح التطبيق من النسخة المثبتة فقط: لا يُثبَّت تحديث دون موافقة
 if(r.mode==='navigate'){e.respondWith(caches.match(r,{ignoreSearch:true}).then(h=>h||fetch(r)));return}
 const net=fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const copy=res.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,copy)))}return res});
 const cached=()=>caches.match(r,{ignoreSearch:r.mode==='navigate'});
 if(font){e.respondWith(cached().then(h=>h||net));return}
 e.waitUntil(net.catch(()=>{}));
 e.respondWith(new Promise((ok,no)=>{
  const t=setTimeout(()=>cached().then(h=>h&&ok(h)),4000);
  net.then(res=>{clearTimeout(t);ok(res)},err=>{clearTimeout(t);cached().then(h=>h?ok(h):no(err))});
 }));
});
