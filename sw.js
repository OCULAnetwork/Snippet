const VERSION='snippet-v1',FILES=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
const FONT_HOSTS=['__none__'];
const clean=r=>r&&r.redirected?r.blob().then(b=>new Response(b,{status:r.status,statusText:r.statusText,headers:r.headers})):Promise.resolve(r);
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>Promise.all(FILES.map(f=>fetch(f,{cache:'reload'}).then(clean).then(r=>r.ok&&c.put(f,r)).catch(()=>{})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==VERSION&&true).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;const u=new URL(q.url);
  if(FONT_HOSTS.indexOf(u.hostname)>=0){e.respondWith(caches.match(q).then(r=>r||fetch(q).then(n=>{const c=n.clone();caches.open(VERSION).then(x=>x.put(q,c));return n})));return}
  if(u.origin!==location.origin)return;
  e.respondWith(fetch(q).then(clean).then(r=>{if(r.ok){const c=r.clone();caches.open(VERSION).then(x=>x.put(q,c))}return r}).catch(()=>caches.match(q,{ignoreSearch:true}).then(r=>r||caches.match(q.mode==='navigate'?'index.html':q.url)).then(clean)))});
