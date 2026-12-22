const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
export function applyAction(action,target,people,history,player){
 const allowed=["help","share","ignore","intimidate","push"];if(!allowed.includes(action)||!target)return null;
 const time=Date.now(),hostile=action==="intimidate"||action==="push",caring=action==="help"||action==="share";
 const event={action,target:target.id,time,x:target.x,y:target.y};history.push(event);
 target.remember?.({kind:hostile?"threat":caring?"care":"neutral",source:"player",action});
 if(action==="help"){target.state="connected";target.stateTime=0;target.goal=null;target.vx*=.25;target.vy*=.25}
 if(action==="share"){
  target.state="connected";target.stateTime=0;
  const friend=people.filter(p=>p!==target&&p.state==="sad"&&distance(p,target)<145).sort((a,b)=>distance(a,target)-distance(b,target))[0];
  if(friend){friend.state="connected";friend.stateTime=0;friend.remember?.({kind:"care",source:target.id,action:"share"});target.changeRelation?.(friend,.5);friend.changeRelation?.(target,.5)}
 }
 if(action==="ignore"){target.memory.push({kind:"neutral",source:"player",age:0,weight:.2});if(target.state==="uneasy")target.state="calm"}
 if(action==="intimidate"){target.state="afraid";target.stateTime=0;target.goal=null}
 if(action==="push"){
  target.state="afraid";target.stateTime=0;target.goal=null;
  const dx=target.x-(player?.x??target.x-1),dy=target.y-(player?.y??target.y),d=Math.hypot(dx,dy)||1;
  target.vx=dx/d*155;target.vy=dy/d*155;
 }
 // Witnesses register the event and may respond, but reactions are probabilistic and local.
 for(const witness of people){
  if(witness===target||witness.gone||distance(witness,target)>155)continue;
  const closeness=1-distance(witness,target)/155;
  if(hostile){
   witness.remember?.({kind:"threat",source:target.id,action});
   witness.changeRelation?.(target,-.25*closeness);
   if(witness.state==="calm"&&Math.random()<.22*closeness){witness.state="uneasy";witness.stateTime=0}
   if(witness.state==="sad"&&Math.random()<.08*closeness){witness.goal=target.id}
  }else if(caring){
   witness.remember?.({kind:"care",source:target.id,action});
   witness.changeRelation?.(target,.18*closeness);
   if(witness.state==="sad"&&Math.random()<.18*closeness){witness.state="connected";witness.stateTime=0;witness.goal=target.id}
  }
 }
 return event;
}