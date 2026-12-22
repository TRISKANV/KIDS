import {Player} from "../player/player.js";import {createCrowd} from "../characters/crowd.js";import {applyAction} from "../interactions/actions.js";import {chooseEnding} from "../endings/endings.js";
export class Game{
 constructor(canvas,ui){this.canvas=canvas;this.ctx=canvas.getContext("2d");this.ui=ui;this.input={x:0,y:0};this.reset();this.resize=()=>{const d=Math.min(devicePixelRatio||1,2);this.w=innerWidth;this.h=innerHeight;canvas.width=this.w*d;canvas.height=this.h*d;this.ctx.setTransform(d,0,0,d,0,0)};addEventListener("resize",this.resize);this.resize()}
 reset(){this.player=new Player();this.people=createCrowd();this.history=[];this.elapsed=0;this.last=0}
 start(){this.running=true;requestAnimationFrame(t=>this.loop(t))}
 setInput(x,y){this.input={x,y}}
 loop(t){if(!this.running)return;const dt=Math.min((t-this.last)/1000||0,.04);this.last=t;this.update(dt);this.draw();requestAnimationFrame(n=>this.loop(n))}
 nearest(){return this.people.filter(p=>!p.gone).sort((a,b)=>Math.hypot(a.x-this.player.x,a.y-this.player.y)-Math.hypot(b.x-this.player.x,b.y-this.player.y))[0]||null}
 update(dt){this.elapsed+=dt;this.player.update(this.input,dt,this.w,this.h);this.people.forEach(p=>p.update(dt,this.player,this.w,this.h));const p=this.nearest(),near=p&&Math.hypot(p.x-this.player.x,p.y-this.player.y)<65;this.ui.hint.textContent=near?"Hay alguien cerca":"Acercate a alguien";this.ui.buttons.forEach(b=>b.disabled=!near);if(this.elapsed>100)this.finish()}
 act(action){const p=this.nearest();if(!p||Math.hypot(p.x-this.player.x,p.y-this.player.y)>65)return;applyAction(action,p,this.history);if(this.people.every(x=>x.gone))this.finish()}
 draw(){const c=this.ctx;c.clearRect(0,0,this.w,this.h);c.fillStyle="#f4f2ed";c.fillRect(0,0,this.w,this.h);this.people.forEach(p=>p.draw(c));this.player.draw(c)}
 finish(){if(!this.running)return;this.running=false;this.ui.endingText.textContent=chooseEnding(this.history);this.ui.ending.classList.remove("hidden")}
 restart(){this.ui.ending.classList.add("hidden");this.reset();this.start()}
}