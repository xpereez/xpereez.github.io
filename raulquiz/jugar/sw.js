// Guarda el juego para abrirlo sin conexión. Cada publicación lleva otro nombre de caché.
const CACHE="raulquiz-jugar-e630bb49057f",F=["./","index.html","datos.js","dibujos.js","aventura.js","aventura-arte.js","phaser.min.js","movil.js","movil.css","manifest.json","icono-180.png","icono-512.png"];
addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(F.map(u=>new Request(u,{cache:"reload"})))).then(()=>skipWaiting())));
addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("raulquiz-jugar-")&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener("fetch",e=>{if(e.request.method!=="GET")return;e.respondWith(caches.open(CACHE).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
