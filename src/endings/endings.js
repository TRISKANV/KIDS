export function chooseEnding(history,people){
 const counts=history.reduce((a,x)=>(a[x.action]=(a[x.action]||0)+1,a),{});
 const harm=(counts.intimidate||0)+(counts.push||0),care=(counts.help||0)+(counts.share||0);
 const afraid=people.filter(p=>p.state==="afraid").length,connected=people.filter(p=>p.state==="connected").length;
 const isolated=people.filter(p=>p.state==="sad").length;
 const rememberedThreat=people.filter(p=>p.memory?.some(m=>m.kind==="threat"&&m.age<55)).length;
 const rememberedCare=people.filter(p=>p.memory?.some(m=>m.kind==="care"&&m.age<55)).length;
 if(!history.length)return "El grupo continúa con su propio ritmo. Tu presencia también formó parte de ese momento.";
 if(harm===0&&care===0)return "El encuentro termina sin una intervención directa. Algunas personas se reconocen; otras siguen siendo desconocidas.";
 if(rememberedThreat>rememberedCare&&afraid>0)return "Cuando te vas, algunas personas todavía mantienen distancia. Otras se acercan entre sí. El lugar no vuelve exactamente a ser el mismo.";
 if(rememberedCare>rememberedThreat&&connected>0)return "Algunas personas permanecen juntas cuando te alejás. Otras siguen su camino. El encuentro deja pequeñas conexiones.";
 if(isolated>3&&connected>0)return "Quedan pequeños grupos y personas que prefieren estar solas. No todos vivieron el encuentro de la misma manera.";
 return "Las personas retoman sus movimientos de distintas maneras. Algunas se quedan, otras se marchan. El lugar sigue cambiando.";
}