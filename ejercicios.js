// Arma las líneas para practicar y las palabras del juego, solo con las teclas ya aprendidas.
const azar=n=>Math.floor(Math.random()*n);
const mezclar=l=>{l=[...l];for(let i=l.length-1;i>0;i--){const j=azar(i+1);[l[i],l[j]]=[l[j],l[i]]}return l};
// Grupos de letras sin sentido. No se repite una letra en el grupo, y desde la tercera lección son de dos: así no salen palabras feas.
function grupos(id,n,cuantos){
 const teclas=[...LECCIONES[id][n].teclas];
 if(n===0)return Array.from({length:cuantos},(_,i)=>["fj","jf","ff","jj","fjf","jfj","ffj","jjf"][(i+azar(3))%8]);
 const todas=n===1?[...teclas,"f","j"]:teclas,suelta=LECCIONES[id][n].id==="mayusculas";
 return Array.from({length:cuantos},(_,i)=>{const l=mezclar(todas);l[0]=teclas[i%teclas.length];return suelta?l[0]:l[0]+(l.slice(1).find(c=>c!==l[0])||"")});
}
// Palabras y frases que se pueden escribir en la lección n. "nuevas" usan alguna tecla de esa lección.
function reserva(id,n){
 const l=LECCIONES[id][n],T=l.id==="espanol"?TEXTOS.en.enEspanol:TEXTOS[id],sab=sabidas(id,n),nueva=new Set(l.teclas);
 const sirve=w=>[...w].every(c=>sab.has(c)),tiene=w=>[...w].some(c=>nueva.has(c));
 const palabras=T.palabras.filter(sirve),frases=T.frases.filter(sirve);
 return{nuevas:palabras.filter(tiene),viejas:palabras.filter(w=>!tiene(w)),frases,frasesNuevas:frases.filter(tiene)};
}
function lineas(id,n){
 const LARGO=32,r=reserva(id,n),cola=[...mezclar(r.nuevas),...mezclar(r.viejas)];
 const llenar=dame=>{let t="";for(let w,k=0;k<20&&(w=dame());k++){if((t+" "+w).trim().length>LARGO)break;t=(t+" "+w).trim()}return t};
 const deGrupos=()=>{const g=grupos(id,n,12);return llenar(()=>g.shift())},dePalabras=()=>llenar(()=>cola.shift());
 const res=[deGrupos()];
 if(n<2)res.push(deGrupos());
 while(res.length<3)res.push(dePalabras()||deGrupos());
 const f=mezclar(r.frasesNuevas.length?r.frasesNuevas:r.frases)[0];
 res.push(f||dePalabras()||deGrupos());
 return res;
}

// ----- El juego, sin dibujos: caen meteoros con palabras y cada palabra escrita se vuelve estrella -----
const OLAS=[6,8,10,12];
function crearPartida({id,n,ppm,carriles=3,avisar=()=>{}}){
 const r=reserva(id,n),cola=[],seg=l=>l*12/ppm; // 1 palabra por minuto = 5 letras por minuto.
 const P={meteoros:[],foco:null,ola:0,vidas:3,estrellas:0,total:0,buenas:0,malas:0,racha:0,mejorRacha:0,fallos:{},tiempo:0,estado:"pausa-ola"};
 const jefes=mezclar(r.frasesNuevas.length>=OLAS.length?r.frasesNuevas:r.frases).slice(0,OLAS.length);
 P.total=OLAS.reduce((a,b)=>a+b)+jefes.length;
 const rellenar=()=>{
  const nuevas=mezclar(r.nuevas),viejas=mezclar(r.viejas);
  // Con pocas palabras se agregan grupos de letras.
  const extra=nuevas.length+viejas.length<15?mezclar([...new Set(grupos(id,n,20))]):[];
  while(nuevas.length||viejas.length)cola.push(...nuevas.splice(0,2),...viejas.splice(0,1));
  extra.forEach(g=>cola.splice(azar(cola.length+1),0,g));
 };
 const inicial=t=>t[0].toLowerCase();
 function sacar(){
  // Dos palabras en el cielo nunca empiezan igual: así se sabe cuál estás escribiendo.
  const usadas=new Set(P.meteoros.map(m=>inicial(m.texto.slice(m.i)||m.texto)));P.meteoros.forEach(m=>usadas.add(inicial(m.texto)));
  for(let v=0;v<2;v++){const k=cola.findIndex(t=>!usadas.has(inicial(t)));if(k>=0)return cola.splice(k,1)[0];if(cola.length<40)rellenar()}
  return null;
 }
 let faltan=0,espera=2.2,jefe=null,pausa=2.2;
 const empezarOla=()=>{P.estado="jugando";faltan=OLAS[P.ola];jefe=jefes[P.ola]||null;espera=.3};
 function soltar(texto,grande){
  // El carril donde el último meteoro ya bajó más.
  const alto=Array.from({length:carriles},(_,c)=>Math.min(2,...P.meteoros.filter(m=>m.carril===c).map(m=>m.y)));
  const mejor=Math.max(...alto),libres=alto.flatMap((a,c)=>a===mejor?[c]:[]),carril=grande?-1:libres[azar(libres.length)];
  const cae=Math.max(9,seg(texto.length+1)*(grande?1.7:3.2)+4)/(1+.07*P.ola);
  P.meteoros.push({texto,i:0,y:0,vel:1/cae,carril,jefe:grande});
 }
 P.avanzar=dt=>{
  if(P.estado==="fin")return;
  if(P.estado==="pausa-ola"){pausa-=dt;if(pausa<=0)empezarOla();return}
  P.tiempo+=dt;
  for(const m of [...P.meteoros]){
   m.y+=m.vel*dt;
   if(m.y<1)continue;
   P.meteoros.splice(P.meteoros.indexOf(m),1);if(P.foco===m)P.foco=null;
   P.vidas--;P.racha=0;avisar("caida",m);
   if(P.vidas<=0){P.estado="fin";avisar("fin");return}
  }
  espera-=dt;
  if(!P.meteoros.length)espera=Math.min(espera,.5);
  if(faltan>0&&espera<=0){const t=sacar();if(t){soltar(t,false);faltan--;espera=Math.max(1.1,seg(t.length+1)/(1+.07*P.ola))}else espera=.4}
  else if(!faltan&&!P.meteoros.length){
   if(jefe){soltar(jefe,true);jefe=null}
   else if(P.ola===OLAS.length-1){P.estado="fin";avisar("fin")}
   else{P.ola++;P.estado="pausa-ola";pausa=2.6;avisar("ola")}
  }
 };
 // Llega una letra. Devuelve true si servía.
 P.letra=c=>{
  if(P.estado!=="jugando")return true;
  let m=P.foco;
  if(!m){m=P.meteoros.filter(x=>x.texto[x.i]===c).sort((a,b)=>b.y-a.y)[0];if(!m){if(c===" ")return true;return fallo(null)}P.foco=m}
  if(m.texto[m.i]!==c)return fallo(m.texto[m.i]);
  m.i++;P.buenas++;P.racha++;P.mejorRacha=Math.max(P.mejorRacha,P.racha);avisar("letra",m);
  if(m.i===m.texto.length){P.meteoros.splice(P.meteoros.indexOf(m),1);P.foco=null;P.estrellas++;avisar("estrella",m)}
  return true;
 };
 function fallo(esperada){P.malas++;P.racha=0;if(esperada)P.fallos[esperada]=(P.fallos[esperada]||0)+1;avisar("mal",P.foco);return false}
 P.soltarFoco=()=>{P.foco=null};
 return P;
}
const precision=(b,m)=>b+m?Math.round(100*b/(b+m)):0;
const velocidad=(letras,seg)=>seg>0?Math.round(letras/5/(seg/60)):0;
