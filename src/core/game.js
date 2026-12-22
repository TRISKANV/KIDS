import {Player} from "../player/player.js";
import {createCrowd} from "../characters/crowd.js";
import {applyAction} from "../interactions/actions.js";
import {chooseEnding} from "../endings/endings.js";
import {getScene,drawScene} from "../scenes/scenes.js";
import {updateAmbientEvent,drawAmbientEvent} from "../events/ambient-events.js";
import {MissionSystem} from "../missions/missions.js";
import {createObjects,nearestObject,pickupObject,drawObjects,useAbstractWeapon} from "../world/objects.js";
export class Game{
 constructor(canvas,ui){this.canvas=canvas;this.ctx=canvas.getContext("2d");this.ui=ui;this.input={x:0,y:0};this.resize=()=>{const d=Math.min(devicePixelRatio||1,2);this.w=innerWidth;this.h=innerHeight;canvas.width=this.w*d;canvas.height=this.h*d;this.ctx.setTransform(d,0,0,d,0,0)};addEventListener("resize",this.resize);this.resize();this.reset()}
 reset(){this.player=new Player();this.people=createCrowd(this.w,this.h);this.history=[];this.elapsed=0;this.sceneIndex=0;this.sceneElapsed=0;this.ambientEvent=null;this.ambientPlayed=new Set();this.transitionTime=0;this.running=false;this.finished=false;this.missions=new MissionSystem();this.objects=createObjects(0,this.w,this.h);this.inventory=[];this.shotEffect=null;this.lastMoveDistance=0;this.updateSceneUI()}
 start(){this.running=true;this.last=0;requestAnimationFrame(t=>this.loop(t))}
 setInput(x,y){this.input={x,y}}
 loop(t){if(!this.running)return;const dt=Math.min((t-this.last)/1000||0,.04);this.last=t;this.update(dt);this.draw();if(this.running)requestAnimationFrame(n=>this.loop(n))}
 nearest(){return this.people.filter(p=>!p.gone).sort((a,b)=>Math.hypot(a.x-this.player.x,a.y-this.player.y)-Math.hypot(b.x-this.player.x,b.y-this.player.y))[0]||null}
 update(dt){
  this.elapsed+=dt;this.sceneElapsed+=dt;const beforeX=this.player.x,beforeY=this.player.y;this.player.update(this.input,dt,this.w,this.h);
  if(Math.hypot(this.player.x-beforeX,this.player.y-beforeY)>1){this.lastMoveDistance+=Math.hypot(this.player.x-beforeX,this.player.y-beforeY);if(this.lastMoveDistance>110){this.missions.trigger("move");this.lastMoveDistance=0}}
  const snapshot=this.people.map(p=>({id:p.id,x:p.x,y:p.y,state:p.state,gone:p.gone,relations:{...p.relations}}));
  this.people.forEach(p=>p.think(dt,this.player,snapshot,this.w,this.h));this.people.forEach(p=>p.move(dt,this.w,this.h));
  if(this.ambientEvent){this.ambientEvent.age+=dt;if(this.ambientEvent.age>=this.ambientEvent.duration)this.ambientEvent=null}
  const sceneId=getScene(this.sceneIndex).id,previousEvent=this.ambientEvent;
  this.ambientEvent=updateAmbientEvent(sceneId,this.sceneElapsed,this.people,this.ambientEvent,this.ambientPlayed.has(sceneId));
  if(!previousEvent&&this.ambientEvent)this.ambientPlayed.add(sceneId);
  if(this.shotEffect){this.shotEffect.age+=dt;if(this.shotEffect.age>.35)this.shotEffect=null}
  this.transitionTime=Math.max(0,this.transitionTime-dt);if(this.transitionTime===0)this.ui.transition.classList.add("hidden");
  this.checkExit();
  const p=this.nearest(),near=p&&Math.hypot(p.x-this.player.x,p.y-this.player.y)<78,obj=nearestObject(this.objects,this.player);
  this.ui.hint.textContent=obj?"Hay algo en el suelo. Podés recogerlo.":near?this.describe(p):this.exitHint();
  this.ui.buttons.forEach(b=>b.disabled=!near);
  this.ui.pickup.disabled=!obj;this.ui.pickup.classList.toggle("hidden",!obj);
  const armed=this.inventory.some(i=>i.type==="weapon");this.ui.fire.disabled=!armed;this.ui.fire.textContent=armed?"DISPARAR":"USAR";if(near)this.missions.trigger("meet");if(this.sceneElapsed>8){this.missions.trigger("wait");this.missions.trigger("observe")}
  this.ui.eventLine.textContent=this.ambientEvent?this.ambientEvent.label:getScene(this.sceneIndex).subtitle;
  this.updateMissionUI();
 }
 describe(p){return p.down?"Alguien quedó tendido en el suelo.":p.state==="afraid"?"Alguien intenta alejarse":p.state==="sad"?"Alguien está aislado":p.state==="connected"?"Alguien busca compañía":p.state==="uneasy"?"Alguien nota tu presencia":"Hay alguien cerca"}
 exitHint(){const scene=getScene(this.sceneIndex);if(!scene.exit)return "Observá cómo continúa la ciudad.";if(this.sceneElapsed<scene.unlock)return "Observá. Todavía queda algo por ocurrir.";return scene.exit==="right"?"El camino continúa hacia la derecha.":"El camino continúa hacia la izquierda."}
 checkExit(){const scene=getScene(this.sceneIndex);if(!scene.exit||this.sceneElapsed<scene.unlock)return;if(scene.exit==="right"&&this.player.x>=this.w-27)this.advanceScene();if(scene.exit==="left"&&this.player.x<=27)this.finish()}
 advanceScene(){if(this.sceneIndex>=2)return;this.sceneIndex++;this.sceneElapsed=0;this.ambientEvent=null;this.transitionTime=2.4;this.player.x=this.w*.24;this.player.y=this.h*.5;this.input={x:0,y:0};this.objects=createObjects(this.sceneIndex,this.w,this.h);this.missions.trigger(this.sceneIndex===1?"corridor":"street");this.people.forEach((p,i)=>{p.x=this.w*.22+Math.random()*this.w*.56;p.y=this.h*.2+Math.random()*this.h*.6;p.vx=0;p.vy=0;p.goal=null;p.stateTime=0});this.history.push({action:"scene_transition",scene:getScene(this.sceneIndex).id,time:Date.now()});this.updateSceneUI();this.ui.transition.classList.remove("hidden");this.ui.transitionText.textContent=getScene(this.sceneIndex).title}
 updateSceneUI(){const scene=getScene(this.sceneIndex);this.ui.sceneTitle.textContent=scene.title;this.ui.sceneCount.textContent=`${this.sceneIndex+1} / 3`;this.ui.eventLine.textContent=scene.subtitle}
 updateMissionUI(){const s=this.missions.status;this.ui.missionTitle.textContent=s.title;this.ui.missionBrief.textContent=s.brief;this.ui.missionObjective.textContent=s.objective;this.ui.inventory.textContent=this.inventory.length?this.inventory.map(i=>i.label).join(" · "):"MANOS LIBRES"}
 act(action){const p=this.nearest();if(!p||Math.hypot(p.x-this.player.x,p.y-this.player.y)>78)return;applyAction(action,p,this.people,this.history,this.player);this.missions.trigger("meet");this.missions.trigger("help");this.ui.hint.textContent=this.describe(p)}
 pickup(){const obj=nearestObject(this.objects,this.player);if(!obj)return;const item=pickupObject(obj);if(item){this.inventory.push(item);this.history.push({action:"pickup",item:item.type,time:Date.now()});this.missions.trigger("object");this.ui.hint.textContent="Recogiste: "+item.label;this.updateMissionUI()}}
 fire(){const weapon=this.inventory.find(i=>i.type==="weapon");if(!weapon)return;const p=this.people.filter(p=>!p.gone&&!p.down).sort((a,b)=>Math.hypot(a.x-this.player.x,a.y-this.player.y)-Math.hypot(b.x-this.player.x,b.y-this.player.y))[0];if(!p||Math.hypot(p.x-this.player.x,p.y-this.player.y)>290){this.ui.hint.textContent="No hay nadie dentro del alcance.";return}this.shotEffect=useAbstractWeapon(p,this.people,this.history,this.player);this.ui.hint.textContent="El sonido interrumpe todo. Las personas reaccionan.";this.missions.trigger("free");this.updateMissionUI()}
 draw(){const c=this.ctx,scene=getScene(this.sceneIndex);c.clearRect(0,0,this.w,this.h);drawScene(c,this.w,this.h,scene.background);drawObjects(c,this.objects);this.people.forEach(p=>p.draw(c));drawAmbientEvent(c,this.ambientEvent,this.w,this.h);this.player.draw(c);if(this.shotEffect){c.strokeStyle="#292929";c.lineWidth=2;c.beginPath();c.arc(this.shotEffect.x,this.shotEffect.y,12+this.shotEffect.age*150,0,Math.PI*2);c.stroke()}}
 finish(){if(!this.running||this.finished)return;this.running=false;this.finished=true;this.ui.endingText.textContent=chooseEnding(this.history,this.people);this.ui.ending.classList.remove("hidden")}
 restart(){this.ui.ending.classList.add("hidden");this.reset();this.start()}
}
