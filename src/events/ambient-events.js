const schedules={
 patio:{at:13,label:"Una pelota rueda por el patio.",kind:"ball"},
 pasillo:{at:15,label:"Una puerta se cierra en algún lugar.",kind:"door"},
 calle:{at:18,label:"Una sirena suena a lo lejos.",kind:"siren"}
};
export function updateAmbientEvent(sceneId,elapsed,people,active,alreadyPlayed=false){
 if(active||alreadyPlayed||!schedules[sceneId]||elapsed<schedules[sceneId].at)return active;
 const event={...schedules[sceneId],age:0,duration:6};
 const candidates=[...people].filter(p=>!p.gone).sort(()=>Math.random()-.5).slice(0,sceneId==="patio"?2:3);
 candidates.forEach((p,i)=>{
  p.remember?.({kind:"ambient",source:"environment",action:event.kind});
  if(event.kind==="door"&&i===0){p.state="uneasy";p.stateTime=0}
  if(event.kind==="siren"&&i<2){p.state="uneasy";p.stateTime=0}
  if(event.kind==="ball"&&i===0){p.goal=null;p.vx+=i===0?8:0}
 });
 return event;
}
export function drawAmbientEvent(c,event,w,h){
 if(!event)return;
 const progress=Math.min(1,event.age/event.duration);
 if(event.kind==="ball"){
  const x=-15+(w+30)*progress,y=h*.66+Math.sin(progress*Math.PI*2)*9;
  c.fillStyle="#292929";c.beginPath();c.arc(x,y,6,0,Math.PI*2);c.fill();
 }
 if(event.kind==="door"){
  c.strokeStyle="#777";c.lineWidth=2;c.beginPath();c.arc(w*.5,h*.18,18+progress*28,0,Math.PI*2);c.stroke();
 }
 if(event.kind==="siren"){
  c.strokeStyle="#777";c.lineWidth=1.5;
  for(let i=0;i<3;i++){c.beginPath();c.arc(w*.5,h*.14,14+i*15+progress*10,Math.PI*1.12,Math.PI*1.88);c.stroke()}
 }
}