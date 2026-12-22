const rand=(a,b)=>a+Math.random()*(b-a);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
export function createCrowd(w,h){
 return Array.from({length:11},(_,id)=>({
  id,x:rand(35,Math.max(50,w-35)),y:rand(55,Math.max(70,h-150)),vx:0,vy:0,
  state:id%5===0?"sad":"calm",phase:rand(0,6),wander:rand(.4,2),goal:null,
  memory:[],relations:{},stateTime:0,decision:rand(.2,.8),gone:false,
  remember(event,weight=1){this.memory.push({...event,weight,age:0});if(this.memory.length>8)this.memory.shift()},
  affinity(other){return this.relations[other.id]||0},
  changeRelation(other,amount){this.relations[other.id]=clamp(this.affinity(other)+amount,-5,5)},
  think(dt,player,snapshot,W,H){
   if(this.down)return;
   this.stateTime+=dt;this.decision-=dt;
   for(const m of this.memory)m.age+=dt;
   this.memory=this.memory.filter(m=>m.age<55);
   const me=snapshot.find(p=>p.id===this.id)||this,px=me.x,py=me.y;
   const pd=Math.hypot(px-player.x,py-player.y)||1;
   if(pd<62&&this.state!=="afraid"&&this.state!=="angry"&&this.state!=="connected")this.state="uneasy";
   if(pd>125&&this.state==="uneasy"&&this.stateTime>3)this.state="calm";
   const nearby=snapshot.filter(p=>p.id!==this.id&&!p.gone&&Math.hypot(p.x-px,p.y-py)<105);
   const threatMemory=this.memory.find(m=>m.kind==="threat"&&m.age<22);
   const rememberedThreat=!!threatMemory;
   const rememberedCare=this.memory.some(m=>m.kind==="care"&&m.age<18);
   if(this.state==="afraid"||rememberedThreat){
    const threat=threatMemory?.source==="player"?player:snapshot.find(p=>p.id===threatMemory?.source)||player;
    const dx=px-threat.x,dy=py-threat.y,d=Math.hypot(dx,dy)||1;
    this.vx+=(dx/d*92-this.vx)*Math.min(1,dt*3);
    this.vy+=(dy/d*92-this.vy)*Math.min(1,dt*3);
    if(this.state==="afraid"&&pd>190&&this.stateTime>5){this.state="uneasy";this.stateTime=0}
   }else{
    let companion=null;
    if(this.state==="sad"||rememberedCare){
     companion=nearby.filter(p=>p.state==="calm"||p.state==="connected").sort((a,b)=>(b.relations?.[this.id]||0)-(a.relations?.[this.id]||0))[0];
    }
    if(!companion)companion=nearby.filter(p=>p.state==="sad"&&this.affinity(p)>-1).sort((a,b)=>this.affinity(b)-this.affinity(a))[0];
    if(companion&&this.decision<=0){
     this.goal=companion.id;this.decision=rand(1,2.5);
     if(this.state==="calm"&&companion.state==="sad"){this.state="connected";this.changeRelation(companion,0.25)}
    }
    const target=snapshot.find(p=>p.id===this.goal);
    if(target&&distance(me,target)>24){
     const dx=target.x-px,dy=target.y-py,d=Math.hypot(dx,dy)||1;
     this.vx+=(dx/d*22-this.vx)*Math.min(1,dt*1.5);this.vy+=(dy/d*22-this.vy)*Math.min(1,dt*1.5);
    }else{
     if(this.goal!==null)this.goal=null;
     this.wander-=dt;
     if(this.wander<=0){this.vx=rand(-17,17);this.vy=rand(-17,17);this.wander=rand(1.2,3.2)}
    }
    if(this.state==="connected"&&!rememberedCare&&this.stateTime>12){this.state="calm";this.stateTime=0}
   }
   // Nearby people notice events without copying every emotion.
   for(const other of nearby){
    if(other.state==="afraid"&&!this.memory.some(m=>m.kind==="threat"&&m.source===other.id&&m.age<4)&&Math.random()<dt*.12){
     this.remember({kind:"threat",source:other.id});this.changeRelation(other,-.15);
     if(this.state==="calm"&&Math.random()<.22){this.state="uneasy";this.stateTime=0}
    }
    if(other.state==="sad"&&this.state==="calm"&&this.decision<=0&&Math.random()<.08){
     this.goal=other.id;this.state="connected";this.changeRelation(other,.2);this.stateTime=0;
    }
   }
  },
  move(dt,W,H){
   if(this.down)return;
   this.x=clamp(this.x+this.vx*dt,15,W-15);this.y=clamp(this.y+this.vy*dt,25,H-25);this.phase+=dt*5;
   const speed=Math.hypot(this.vx,this.vy);if(speed>75){this.vx*=.96;this.vy*=.96}
  },
  draw(c){
   c.save();if(this.down){c.translate(this.x,this.y);c.rotate(-.95);c.strokeStyle="#292929";c.lineWidth=4;c.lineCap="round";c.beginPath();c.moveTo(-10,0);c.lineTo(10,0);c.moveTo(-2,0);c.lineTo(-7,7);c.moveTo(3,0);c.lineTo(8,7);c.stroke();c.restore();return;}const bob=Math.sin(this.phase)*1.5;c.translate(this.x,this.y+bob);
   c.strokeStyle="#292929";c.fillStyle=this.state==="afraid"?"#777":"#292929";c.lineWidth=3;c.lineCap="round";
   c.beginPath();c.moveTo(-3,5);c.lineTo(-4,15);c.moveTo(3,5);c.lineTo(4,15);c.stroke();
   c.beginPath();c.ellipse(0,-3,8,11,0,0,Math.PI*2);c.fill();
   if(this.state==="sad"){c.beginPath();c.moveTo(11,-2);c.lineTo(17,5);c.stroke()}
   if(this.state==="afraid"){c.beginPath();c.moveTo(-10,-8);c.lineTo(-14,-12);c.moveTo(10,-8);c.lineTo(14,-12);c.stroke()}
   c.restore();
  }
 }));
}