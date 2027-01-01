// Guarda el juego para abrirlo sin conexión. Cada publicación lleva otro nombre de caché.
const CACHE="raulquiz-jugar-011d50ef563a",F=["./","index.html","datos.js","dibujos.js","aventura.js","aventura-arte.js","phaser.min.js","movil.js","movil.css","manifest.json","icono-180.png","icono-512.png"];
addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(F.map(u=>new Request(u,{cache:"reload"})))).then(()=>skipWaiting())));
// Al estrenar versión se avisa a lo que esté abierto. Las páginas de antes de la 1.67 no saben contestar: esas se recargan desde aquí.
const avisa=async()=>{for(const c of await clients.matchAll({type:"window"})){const m=new MessageChannel(),sabe=await new Promise(si=>{m.port1.onmessage=()=>si(true);setTimeout(()=>si(false),2500);c.postMessage("nueva",[m.port2])});if(!sabe)c.navigate(c.url).catch(()=>{})}}; // sin esperar: la recarga espera a que esto termine
addEventListener("activate",e=>e.waitUntil((async()=>{const v=(await caches.keys()).filter(x=>x.startsWith("raulquiz-jugar-")&&x!==CACHE);await clients.claim();await Promise.all(v.map(x=>caches.delete(x)));if(v.length)await avisa()})()));
addEventListener("fetch",e=>{if(e.request.method!=="GET")return;e.respondWith(caches.open(CACHE).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
