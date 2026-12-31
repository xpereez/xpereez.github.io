// Solo en la versión para el navegador (iPhone): hace lo que en Android hace MainActivity.
(()=>{
const raiz=document.documentElement,ios=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
const instalada=navigator.standalone===true||matchMedia("(display-mode: standalone)").matches;
let jugando=false,luz=null;
const enciende=async()=>{if(!jugando||luz||document.hidden||!navigator.wakeLock)return;try{luz=await navigator.wakeLock.request("screen");luz.addEventListener("release",()=>{luz=null});if(!jugando)luz.release()}catch(e){luz=null}};
window.Movil={juego(si){jugando=si;if(si)enciende();else if(luz)luz.release()},comparte(t){if(navigator.share)navigator.share({text:t}).catch(()=>{});else if(navigator.clipboard)navigator.clipboard.writeText(t).catch(()=>{})}};
// Al salir de la app o bloquear el móvil se guarda la partida y se para, como en Android
const cambia=()=>{const f=window.pausa;if(f)f(document.hidden);if(!document.hidden)enciende()};
document.addEventListener("visibilitychange",cambia);addEventListener("pagehide",()=>{if(window.pausa)window.pausa(true)});
// Tras una llamada, iOS deja el sonido cortado hasta el siguiente toque
addEventListener("pointerup",()=>{try{if(audio&&audio.state==="interrupted")audio.resume()}catch(e){}},true);
// Sin zoom ni lupa mientras se juega
for(const t of["gesturestart","dblclick"])document.addEventListener(t,ev=>ev.preventDefault(),{passive:false});
for(const t of["touchstart","touchmove"])document.addEventListener(t,ev=>{if(ev.cancelable&&ev.target.closest&&ev.target.closest(".zona,.mandos"))ev.preventDefault()},{passive:false});
document.addEventListener("contextmenu",ev=>{if(!ev.target.closest("input,textarea,.dato"))ev.preventDefault()});
// iOS no deja girar la pantalla desde la página: con el móvil de pie, el juego espera
const depie=matchMedia("(orientation:portrait) and (pointer:coarse)");
setInterval(()=>{if(!jugando)return;const j=Aventura.prueba.juego,l=j&&j.isRunning&&j.loop;if(!l)return;if(depie.matches){if(l.running)l.sleep()}else if(!l.running&&!document.hidden)l.wake()},150);
if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
// Versiones nuevas: se buscan al abrir, al volver a la app y cada diez minutos. Se ponen solas en Inicio; en mitad de una partida, esperan
const sw="serviceWorker"in navigator&&location.protocol==="https:"||window.PRUEBASW?navigator.serviceWorker:null;let reg=null,mirado=0,lista=false,tocado=0,barra=null;
const llano=t=>{const d=document.createElement("div");d.className="nuevav";d.setAttribute("role","status");d.textContent=t;document.body.append(d);return d};
const recarga=()=>{if(window.pausa)window.pausa(true);location.reload()};
const prueba=()=>{if(!lista)return;const b=document.body.classList,menus=!jugando&&b.contains("conbarra")&&!b.contains("conjuego");
  if(menus&&document.querySelector(".avent")&&!document.querySelector(".capa")&&Date.now()-tocado>1200)return recarga();
  if(menus&&!barra){barra=llano("Hay una versión nueva lista.");const q=document.createElement("button");q.type="button";q.textContent="Actualizar";q.onclick=recarga;barra.append(q)}else if(!menus&&barra){barra.remove();barra=null}};
const nueva=()=>{if(lista)return;lista=true;setInterval(prueba,400)};
const busca=ya=>{if(!reg||!ya&&Date.now()-mirado<6e4)return Promise.resolve();mirado=Date.now();return reg.update().catch(()=>{throw 0})};
addEventListener("pointerdown",()=>{tocado=Date.now()},true);
if(sw){const antes=!!sw.controller;sw.addEventListener("message",ev=>{if(ev.data==="nueva"&&ev.ports[0]){ev.ports[0].postMessage(1);nueva()}});if(antes)sw.addEventListener("controllerchange",nueva);
  sw.register("sw.js",{updateViaCache:"none"}).then(r=>{reg=r;mirado=Date.now()}).catch(()=>{});
  const mira=()=>{if(!document.hidden)busca().catch(()=>{})};document.addEventListener("visibilitychange",mira);addEventListener("pageshow",mira);addEventListener("online",mira);setInterval(mira,6e5)}
// En Inicio se ve qué versión hay y se puede buscar otra a mano
Movil.pie=h=>{const t=h("span",{textContent:"Versión "+VERSION}),q=h("button",{type:"button",textContent:"Buscar versión nueva",on:async()=>{q.disabled=true;t.textContent="Buscando…";try{if(!reg||navigator.onLine===false)throw 0;await busca(true);const n=reg.installing||reg.waiting;t.textContent=lista||n?"Descargando la versión nueva…":"Tienes la última: "+VERSION}catch(e){t.textContent="Sin conexión. Tienes la "+VERSION}q.disabled=false}});return h("p",{cl:"pie verv"},t,q)};
addEventListener("load",()=>{try{const k="raulquiz-jugar-version",a=localStorage.getItem(k);if(a!==VERSION){const habia=a||localStorage.length>1;localStorage.setItem(k,VERSION);if(habia){const d=llano("Actualizado a la versión "+VERSION);setTimeout(()=>d.remove(),5000)}}}catch(e){}});
// La partida de la app instalada no es la misma que la de Safari: por eso se propone instalarla antes de empezar
if(ios&&!instalada){let visto=false;try{visto=!!localStorage.getItem("raulquiz-jugar-safari")}catch(e){}
  if(!visto)addEventListener("DOMContentLoaded",()=>{const d=document.createElement("div");d.className="instala";d.innerHTML='<div><img src="icono-180.png" width="76" height="76" alt=""><h1>raulQuiz</h1><p>Para jugar a pantalla completa y sin conexión, ponlo en tu iPhone como una app:</p><ol><li>Abre esta página en Safari y toca <b>Compartir</b> <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3M8 7l4-4 4 4M7 11H5v10h14V11h-2"/></svg>. Si no lo ves, está dentro de los tres puntos.</li><li>Elige <b>Añadir a pantalla de inicio</b>.</li><li>Abre raulQuiz desde el icono nuevo.</li></ol><p>Hazlo antes de empezar: lo que juegues aquí no pasa solo a la app.</p><button type="button">Jugar sin instalar</button></div>';
    d.querySelector("button").onclick=()=>{try{localStorage.setItem("raulquiz-jugar-safari","1")}catch(e){}d.remove()};document.body.append(d)})}
})();
