const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export function createObjects(sceneIndex,w,h){
 const common=[{id:"note-"+sceneIndex,type:"note",label:"NOTA",x:w*.72,y:h*.34,taken:false}];
 if(sceneIndex===0)return [...common,{id:"ball",type:"ball",label:"PELOTA",x:w*.28,y:h*.68,taken:false}];
 if(sceneIndex===1)return [...common,{id:"key",type:"key",label:"LLAVE",x:w*.68,y:h*.72,taken:false}];
 return [...common,{id:"weapon",type:"weapon",label:"OBJETO",x:w*.76,y:h*.62,taken:false}];
}
export function nearestObject(objects,player,radius=38){return objects.filter(o=>!o.taken).map(o=>({...o,d:Math.hypot(o.x-player.x,o.y-player.y)})).filter(o=>o.d<radius).sort((a,b)=>a.d-b.d)[0]||null}
export function drawObjects(c,objects){for(const o of objects){if(o.taken)continue;c.save();c.translate(o.x,o.y);c.strokeStyle="#333";c.fillStyle="#f4f2ed";c.lineWidth=2;if(o.type==="weapon"){c.rotate(-.25);c.fillRect(-12,-3,24,6);c.strokeRect(-12,-3,24,6);c.fillRect(-3,2,6,9)}else if(o.type==="key"){c.beginPath();c.arc(-4,0,5,0,Math.PI*2);c.stroke();c.beginPath();c.moveTo(1,0);c.lineTo(12,0);c.lineTo(12,4);c.stroke()}else if(o.type==="note"){c.fillRect(-7,-9,14,18);c.strokeRect(-7,-9,14,18);c.beginPath();c.moveTo(-4,-3);c.lineTo(4,-3);c.moveTo(-4,2);c.lineTo(4,2);c.stroke()}else{c.beginPath();c.arc(0,0,7,0,Math.PI*2);c.fill();c.stroke()}c.restore()}}
export function pickupObject(object){if(!object||object.taken)return null;object.taken=true;return {id:object.id,type:object.type,label:object.label}}
export function useAbstractWeapon(target,people,history,player){
 if(!target||target.gone)return null;
 target.state="afraid";target.stateTime=0;target.gone=false;target.down=true;target.vx=0;target.vy=0;
 target.remember?.({kind:"impact",source:"player",action:"shot"});
 history.push({action:"shot",target:target.id,time:Date.now(),x:target.x,y:target.y});
 for(const p of people){if(p===target||p.gone)continue;const d=Math.hypot(p.x-target.x,p.y-target.y);if(d<220){p.remember?.({kind:"threat",source:"player",action:"shot"});p.state="afraid";p.stateTime=0;p.goal=null;p.changeRelation?.(target,-.4)}}
 return {x:target.x,y:target.y,age:0};
}
