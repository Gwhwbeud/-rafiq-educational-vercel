const CACHE='rafiq-educational-vercel-v15',FONTS='rafiq-fonts';
const FILES=['./','./index.html','./arabic.html','./ui-plus.css','./ui-plus.js','./manifest.webmanifest','./assistant-config.js','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k!==FONTS).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request;const u=new URL(r.url);
  // Never cache serverless API requests or responses.
  if(u.origin===self.location.origin && (u.pathname==='/api' || u.pathname.startsWith('/api/')))return;
  if(r.method!=='GET')return;
  if(u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com'){
    e.respondWith(caches.open(FONTS).then(c=>c.match(r).then(hit=>{
      const net=fetch(r).then(res=>{if(res.ok||res.type==='opaque')c.put(r,res.clone());return res}).catch(()=>hit);
      return hit||net;})));return;}
  if(u.origin!==self.location.origin)return;
  e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp));}return res}).catch(()=>caches.match('./index.html'))));
});
