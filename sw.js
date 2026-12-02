const CACHE='mis-finanzas-acceso-v1';
const archivos=['./','./index.html','./inicio.js','./manifest.webmanifest',
  './icono-192.png','./icono-512.png','./icono-adaptable.png'];

self.addEventListener('install',evento=>{
  evento.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(archivos)));
});

self.addEventListener('activate',evento=>{
  evento.waitUntil(caches.keys().then(claves=>Promise.all(claves
    .filter(clave=>clave.startsWith('mis-finanzas-acceso-') && clave!==CACHE)
    .map(clave=>caches.delete(clave)))));
});

self.addEventListener('fetch',evento=>{
  const url=new URL(evento.request.url);
  if(evento.request.method!=='GET' || url.origin!==self.location.origin ||
    !archivos.some(archivo=>new URL(archivo,self.registration.scope).href===url.href)) return;
  evento.respondWith(fetch(evento.request).catch(()=>caches.match(evento.request)));
});
