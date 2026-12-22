const rand=(a,b)=>a+Math.random()*(b-a);
export function createCrowd(w,h){return Array.from({length:11},(_,id)=>({id,x:rand(35,Math.max(50,w-35)),y:rand(55,Math.max(70,h-150)),vx:0,vy:0,state:id%5===0?"sad":"calm",memory:0,phase:rand(0,6),wander:rand(.4,2),goal:null,update(dt,player,all,W,H){
 const dx=this.x-player.x,dy=this.y-player.y,d=Math.hypot(dx,dy)||1;
 if(d<66&&this.state!=="afraid"&&this.state!=="angry"&&this.state!=="connected")this.state="uneasy";
 if(d>115&&this.state==="uneasy")this.state="calm";
 if(this.memory>0)this.memory-=dt;
 if(this.state==="afraid"||this.state==="angry"){this.vx+=(dx/d*95-this.vx)*Math.min(1,dt*3);this.vy+=(dy/d*95-this.vy)*Math.min(1,dt*3)}
 else{
  const nearby=all.filter(p=>p!==this&&!p.gone&&Math.hypot(p.x-this.x,p.y-this.y)<55);
  const sad=nearby.find(p=>p.state==="sad");
  if(sad&&this.state==="calm"){this.state="connected";this.goal=sad}
  if(this.state==="connected"&&this.goal){const gx=this.goal.x-this.x,gy=this.goal.y-this.y,gl=Math.hypot(gx,gy)||1;this.vx+=(gx/gl*24-this.vx)*dt;this.vy+=(gy/gl*24-this.vy)*dt;if(gl<25)this.goal=null}
  else{this.wander-=dt;if(this.wander<=0){this.vx=rand(-18,18);this.vy=rand(-18,18);this.wander=rand(1,3)}}
 }
 this.x=Math.max(15,Math.min(W-15,this.x+this.vx*dt));this.y=Math.max(25,Math.min(H-25,this.y+this.vy*dt));this.phase+=dt*5;
},draw(c){const bob=Math.sin(this.phase)*1.5;c.save();c.translate(this.x,this.y+bob);c.strokeStyle="#292929";c.fillStyle=this.state==="afraid"?"#777":"#292929";c.lineWidth=3;c.lineCap="round";c.beginPath();c.moveTo(-3,5);c.lineTo(-4,15);c.moveTo(3,5);c.lineTo(4,15);c.stroke();c.beginPath();c.ellipse(0,-3,8,11,0,0,Math.PI*2);c.fill();if(this.state==="sad"){c.beginPath();c.moveTo(11,-2);c.lineTo(17,5);c.stroke()}c.restore()}
}))}