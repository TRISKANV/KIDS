import { Game } from "./core/game.js";
const canvas=document.querySelector("#world");
const game=new Game(canvas,{hint:document.querySelector("#hint"),buttons:[...document.querySelectorAll("[data-action]")],ending:document.querySelector("#ending"),endingText:document.querySelector("#ending-text")});
game.start();
const pad=document.querySelector("#joystick"),knob=document.querySelector("#stick");let pointer=null;
function move(e){if(pointer!==e.pointerId)return;const r=pad.getBoundingClientRect(),dx=e.clientX-r.left-r.width/2,dy=e.clientY-r.top-r.height/2,len=Math.hypot(dx,dy)||1,s=Math.min(1,34/len),x=dx*s,y=dy*s;knob.style.transform=`translate(${x}px,${y}px)`;game.setInput(x/34,y/34);}
pad.addEventListener("pointerdown",e=>{pointer=e.pointerId;pad.setPointerCapture(pointer);move(e)});pad.addEventListener("pointermove",move);
function stop(e){if(pointer!==e.pointerId)return;pointer=null;knob.style.transform="translate(0,0)";game.setInput(0,0)}
pad.addEventListener("pointerup",stop);pad.addEventListener("pointercancel",stop);
document.querySelectorAll("[data-action]").forEach(b=>b.addEventListener("click",()=>game.act(b.dataset.action)));
document.querySelector("#restart").addEventListener("click",()=>game.restart());