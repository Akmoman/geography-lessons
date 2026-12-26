// يحفظ صفحة الموقع لتفتح بلا إنترنت. العروض والدفاتر والفيديوهات تُنزَّل من الشبكة دائمًا.
const C='geo-lessons-v1';
const SHELL=['./','manifest.webmanifest','img/earth.webp','img/teacher.jpg','img/plane.png','img/satellite.png','img/ship.png','img/camera.png','img/icon-192.png','font/cairo-arabic-400-normal.woff2','font/cairo-arabic-700-normal.woff2','font/cairo-arabic-900-normal.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('geo-lessons-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url),base=new URL('./',self.location).pathname;
  if(r.method!=='GET'||u.origin!==self.location.origin||!u.pathname.startsWith(base))return;
  const p=u.pathname.slice(base.length),page=r.mode==='navigate'&&(p===''||p==='index.html');
  if(!page&&!/^(img|font)\//.test(p))return;
  // الشبكة أولًا ليصل كل تعديل جديد، والنسخة المحفوظة عند انقطاع الإنترنت
  const key=page?'./':r;
  e.respondWith(fetch(r).then(x=>{if(x.ok&&x.status===200){const y=x.clone();e.waitUntil(caches.open(C).then(c=>c.put(key,y)))}return x}).catch(()=>caches.open(C).then(c=>c.match(key)).then(x=>x||Response.error())));
});
