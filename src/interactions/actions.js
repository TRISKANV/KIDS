export function applyAction(action,target,people,history){
 const allowed=["help","share","ignore","intimidate","push"];if(!allowed.includes(action))return;
 history.push({action,target:target.id,time:Date.now()});
 if(action==="help"){target.state="connected";target.memory=24;target.vx*=.25;target.vy*=.25}
 if(action==="share"){target.state="connected";target.memory=32;const friend=people.find(p=>p!==target&&p.state==="sad"&&Math.hypot(p.x-target.x,p.y-target.y)<130);if(friend){friend.state="connected";friend.memory=18}}
 if(action==="ignore"){target.memory=4;if(target.state==="uneasy")target.state="calm"}
 if(action==="intimidate"){target.state="afraid";target.memory=28;target.goal=null}
 if(action==="push"){target.state="afraid";target.memory=35;const dx=target.x-(innerWidth/2),dy=target.y-(innerHeight/2),d=Math.hypot(dx,dy)||1;target.vx=dx/d*150;target.vy=dy/d*150}
}