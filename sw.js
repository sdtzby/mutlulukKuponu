const prefix = 'mutluluk-' + self.registration.scope + '-';
const version = prefix + '5';
const paths = ['./','./index.html','./app.js','./style.css','./manifest.webmanifest','./assets/cigdem.webp','./assets/icon-192.png','./assets/icon-512.png',...Array.from({length:21},(_,i)=>'./assets/'+String(i+1).padStart(2,'0')+'.png')];
self.addEventListener('install',event=>event.waitUntil(caches.open(version).then(cache=>cache.addAll(paths.map(path=>new Request(path,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==version).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET' || !event.request.url.startsWith(self.registration.scope)) return;
  event.respondWith(caches.open(version).then(async cache=>(await cache.match(event.request)) || (event.request.mode==='navigate' && await cache.match('./index.html')) || fetch(event.request)));
});
