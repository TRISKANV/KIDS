import { Game } from "./core/game.js";
const game=new Game(document.querySelector("#world"),{
 hint:document.querySelector("#hint"),buttons:[...document.querySelectorAll("[data-action]")],
 ending:document.querySelector("#ending"),endingText:document.querySelector("#ending-text"),
 sceneTitle:document.querySelector("#scene-title"),sceneCount:document.querySelector("#scene-count"),
 eventLine:document.querySelector("#event-line"),transition:document.querySelector("#scene-transition"),
 transitionText:document.querySelector("#scene-transition-text"),missionTitle:document.querySelector("#mission-title"),
 missionBrief:document.querySelector("#mission-brief"),missionObjective:document.querySelector("#mission-objective"),
 inventory:document.querySelector("#inventory"),pickup:document.querySelector("#pickup"),fire:document.querySelector("#fire")
});
game.start();
const pad=document.querySelector("#joystick"),knob=document.querySelector("#stick");let pointer=null;
function move(e){if(pointer!==e.pointerId)return;const r=pad.getBoundingClientRect(),dx=e.clientX-r.left-r.width/2,dy=e.clientY-r.top-r.height/2,len=Math.hypot(dx,dy)||1,s=Math.min(1,36/len),x=dx*s,y=dy*s;knob.style.transform=`translate(${x}px,${y}px)`;game.setInput(x/36,y/36)}
pad.addEventListener("pointerdown",e=>{pointer=e.pointerId;pad.setPointerCapture(pointer);move(e)});pad.addEventListener("pointermove",move);
function stop(e){if(pointer!==e.pointerId)return;pointer=null;knob.style.transform="translate(0,0)";game.setInput(0,0)}
pad.addEventListener("pointerup",stop);pad.addEventListener("pointercancel",stop);
document.querySelectorAll("[data-action]").forEach(b=>b.addEventListener("click",()=>game.act(b.dataset.action)));
document.querySelector("#pickup").addEventListener("click",()=>game.pickup());
document.querySelector("#fire").addEventListener("click",()=>game.fire());
document.querySelector("#finish").addEventListener("click",()=>game.finish());
document.querySelector("#restart").addEventListener("click",()=>game.restart());
if("serviceWorker" in navigator){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));}
