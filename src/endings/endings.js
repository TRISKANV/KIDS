export function chooseEnding(history,people){
 const counts=history.reduce((a,x)=>(a[x.action]=(a[x.action]||0)+1,a),{});
 const harm=(counts.intimidate||0)+(counts.push||0),care=(counts.help||0)+(counts.share||0),afraid=people.filter(p=>p.state==="afraid").length,connected=people.filter(p=>p.state==="connected").length;
 if(!history.length)return "El grupo continúa con su propio ritmo. Tu presencia también formó parte de ese momento.";
 if(harm>care&&afraid>=2)return "Cuando te vas, algunas personas todavía mantienen distancia. Otras se acercan entre sí. El lugar no vuelve exactamente a ser el mismo.";
 if(care>harm&&connected>=2)return "Algunas personas permanecen juntas cuando te alejás. Otras siguen su camino. El encuentro deja pequeñas conexiones.";
 if(harm===care)return "El grupo queda dividido en pequeños grupos. Nadie parece tener una explicación única de lo ocurrido.";
 return "Las personas retoman sus movimientos de distintas maneras. Algunas se quedan, otras se marchan. El lugar sigue cambiando.";
}