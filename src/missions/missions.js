export const MISSIONS=[
 {id:"routine",title:"PRUEBA 01 · LA RUTINA",brief:"Seguí el recorrido indicado. No hay apuro.",steps:[{id:"move",text:"Recorré el patio.",done:false},{id:"meet",text:"Acercate a alguien.",done:false},{id:"wait",text:"Quedate un momento.",done:false}]},
 {id:"company",title:"PRUEBA 02 · LA CONVIVENCIA",brief:"Hay personas que parecen necesitar algo.",steps:[{id:"help",text:"Interactuá con alguien.",done:false},{id:"observe",text:"Observá qué hacen los demás.",done:false}]},
 {id:"order",title:"PRUEBA 03 · EL ORDEN",brief:"El sistema espera que sigas las indicaciones.",steps:[{id:"corridor",text:"Atravesá el pasillo.",done:false},{id:"object",text:"Encontrá algo fuera de lugar.",done:false}]},
 {id:"choice",title:"PRUEBA 04 · LA INTERRUPCIÓN",brief:"La siguiente instrucción no explica qué hacer.",steps:[{id:"street",text:"Llegá a la calle.",done:false},{id:"free",text:"Decidí cómo continuar.",done:false}]}
];
export class MissionSystem{
 constructor(){this.index=0;this.progress=new Set();this.startedAt=0;this.log=[]}
 get current(){return MISSIONS[Math.min(this.index,MISSIONS.length-1)]}
 get complete(){return this.index>=MISSIONS.length}
 get status(){const m=this.current;if(!m)return {title:"SIN INSTRUCCIONES",brief:"El sistema dejó de indicar el camino.",objective:"El mundo continúa."};const step=m.steps.find(s=>!this.progress.has(m.id+":"+s.id));return {title:m.title,brief:m.brief,objective:step?.text||"Prueba completada. Continuá cuando quieras."}}
 mark(id){const m=this.current;if(!m)return false;const key=m.id+":"+id;if(this.progress.has(key))return false;this.progress.add(key);this.log.push({mission:m.id,step:id,time:Date.now()});if(m.steps.every(s=>this.progress.has(m.id+":"+s.id)))this.index=Math.min(this.index+1,MISSIONS.length);return true}
 trigger(id){return this.mark(id)}
}
