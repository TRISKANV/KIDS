import {Player} from "../player/player.js";
import {createCrowd} from "../characters/crowd.js";
import {applyAction} from "../interactions/actions.js";
import {chooseEnding} from "../endings/endings.js";
export class Game{
 constructor(canvas,ui){this.canvas=canvas;this.ctx=canvas.getContext("2d");this.ui=ui;this.input={x:0,y:0};this.resize=()=>{const d=Math.min(devicePixelRatio||1,2);this.w=innerWidth;this.h=innerHeight;canvas.width=this.w*d;canvas.height=this.h*d;this.ctx.setTransform(d,0,0,d,0,0)};addEventListener("resize",this.resize);this.resize();this.reset()}
 reset(){this.player=new Player();this.people=createCrowd(this.w,this.h);this.history=[];this.elapsed=0;this.last=0;this.running=false}
 start(){this.running=true;this.last=0;requestAnimationFrame(t=>this.loop(t))}
 setInput(x,y){this.input={x,y}}
 loop(t){if(!this.running)return;const dt=Math.min((t-this.last)/1000||0,.04);this.last=t;this.update(dt);this.draw();requestAnimationFrame(n=>this.loop(n))}
 nearest(){return this.people.filter(p=>!p.gone).sort((a,b)=>Math.hypot(a.x-this.player.x,a.y-this.player.y)-Math.hypot(b.x-this.player.x,b.y-this.player.y))[0]||null}
 update(dt){
  this.elapsed+=dt;this.player.update(this.input,dt,this.w,this.h);
  // Every character makes decisions from the same frame snapshot, avoiding update-order bias.
  const snapshot=this.people.map(p=>({id:p.id,x:p.x,y:p.y,state:p.state,gone:p.gone,relations:{...p.relations}}));
  this.people.forEach(p=>p.think(dt,this.player,snapshot,this.w,this.h));
  this.people.forEach(p=>p.move(dt,this.w,this.h));
  const p=this.nearest(),near=p&&Math.hypot(p.x-this.player.x,p.y-this.player.y)<78;
  this.ui.hint.textContent=near?this.describe(p):"Observá. Acercate a alguien.";
  this.ui.buttons.forEach(b=>b.disabled=!near);
 }
 describe(p){return p.state==="afraid"?"Alguien intenta alejarse":p.state==="sad"?"Alguien está aislado":p.state==="connected"?"Alguien busca compañía":p.state==="uneasy"?"Alguien nota tu presencia":"Hay alguien cerca"}
 act(action){const p=this.nearest();if(!p||Math.hypot(p.x-this.player.x,p.y-this.player.y)>78)return;applyAction(action,p,this.people,this.history,this.player);this.ui.hint.textContent=this.describe(p)}
 draw(){const c=this.ctx;c.clearRect(0,0,this.w,this.h);c.fillStyle="#f4f2ed";c.fillRect(0,0,this.w,this.h);c.strokeStyle="#e7e4dd";c.lineWidth=1;for(let x=30;x<this.w;x+=80){c.beginPath();c.moveTo(x,0);c.lineTo(x,this.h);c.stroke()}for(let y=30;y<this.h;y+=80){c.beginPath();c.moveTo(0,y);c.lineTo(this.w,y);c.stroke()}this.people.forEach(p=>p.draw(c));this.player.draw(c)}
 finish(){if(!this.running)return;this.running=false;this.ui.endingText.textContent=chooseEnding(this.history,this.people);this.ui.ending.classList.remove("hidden")}
 restart(){this.ui.ending.classList.add("hidden");this.reset();this.start()}
}