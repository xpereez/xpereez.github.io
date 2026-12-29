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
if("serviceWorker"in navigator&&location.protocol==="https:")navigator.serviceWorker.register("sw.js",{updateViaCache:"none"}).catch(()=>{});
// La partida de la app instalada no es la misma que la de Safari: por eso se propone instalarla antes de empezar
if(ios&&!instalada){let visto=false;try{visto=!!localStorage.getItem("raulquiz-jugar-safari")}catch(e){}
  if(!visto)addEventListener("DOMContentLoaded",()=>{const d=document.createElement("div");d.className="instala";d.innerHTML='<div><img src="icono-180.png" width="76" height="76" alt=""><h1>raulQuiz</h1><p>Para jugar a pantalla completa y sin conexión, ponlo en tu iPhone como una app:</p><ol><li>Abre esta página en Safari y toca <b>Compartir</b> <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3M8 7l4-4 4 4M7 11H5v10h14V11h-2"/></svg>. Si no lo ves, está dentro de los tres puntos.</li><li>Elige <b>Añadir a pantalla de inicio</b>.</li><li>Abre raulQuiz desde el icono nuevo.</li></ol><p>Hazlo antes de empezar: lo que juegues aquí no pasa solo a la app.</p><button type="button">Jugar sin instalar</button></div>';
    d.querySelector("button").onclick=()=>{try{localStorage.setItem("raulquiz-jugar-safari","1")}catch(e){}d.remove()};document.body.append(d)})}
})();
