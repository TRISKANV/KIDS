export const SCENES=[
 {id:"patio",title:"EL PATIO",subtitle:"Un lugar donde todos parecen conocerse.",exit:"right",unlock:28,background:"patio"},
 {id:"pasillo",title:"EL PASILLO",subtitle:"Algunos se quedan atrás. Otros siguen caminando.",exit:"right",unlock:28,background:"corridor"},
 {id:"calle",title:"LA CALLE",subtitle:"La ciudad continúa, incluso cuando nadie la mira.",exit:"left",unlock:28,background:"street"}
];
export function getScene(index){return SCENES[Math.max(0,Math.min(SCENES.length-1,index))]}
export function drawScene(c,w,h,kind){
 c.fillStyle="#f4f2ed";c.fillRect(0,0,w,h);c.lineWidth=1;c.strokeStyle="#e7e4dd";
 if(kind==="corridor"){
  c.beginPath();c.moveTo(w*.2,0);c.lineTo(w*.2,h);c.moveTo(w*.8,0);c.lineTo(w*.8,h);c.moveTo(w*.2,h*.18);c.lineTo(w*.8,h*.18);c.stroke();
  for(let y=h*.3;y<h;y+=52){c.beginPath();c.moveTo(w*.2,y);c.lineTo(w*.8,y);c.stroke()}
 }else if(kind==="street"){
  c.beginPath();c.moveTo(w*.18,0);c.lineTo(w*.18,h);c.moveTo(w*.82,0);c.lineTo(w*.82,h);c.stroke();
  c.setLineDash([18,18]);c.beginPath();c.moveTo(w*.5,0);c.lineTo(w*.5,h);c.stroke();c.setLineDash([]);
  for(let y=35;y<h;y+=95){c.beginPath();c.moveTo(0,y);c.lineTo(w*.18,y);c.moveTo(w*.82,y);c.lineTo(w,y);c.stroke()}
 }else{
  for(let x=30;x<w;x+=80){c.beginPath();c.moveTo(x,0);c.lineTo(x,h);c.stroke()}
  for(let y=30;y<h;y+=80){c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke()}
 }
}