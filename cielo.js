// Dibuja la partida: noche en el altiplano, meteoros con palabras y un cielo que se llena de estrellas.
function crearCielo(lienzo,{quieto=false}={}){
 const x=lienzo.getContext("2d");let W=0,H=0,P=null,rayos=[],chispas=[],estrellas=[],fondo=[],golpe=0,letrero="";
 const LETRA='"Segoe UI",system-ui,sans-serif';
 // Tamaño de letra según la pantalla.
 const tam=()=>W<520?18:22,suelo=()=>H-54;
 function medir(alto){
  const r=Math.min(devicePixelRatio||1,2);W=lienzo.clientWidth;H=alto;lienzo.style.height=H+"px";lienzo.width=W*r;lienzo.height=H*r;x.setTransform(r,0,0,r,0,0);
  fondo=Array.from({length:Math.round(W*H/5200)},(_,i)=>[(i*137.5)%W,(i*i*31.7)%(H*.75),.5+(i%3)*.35]);
 }
 const carriles=()=>Math.max(2,Math.min(4,Math.floor(W/190)));
 function lugar(m){
  x.font=`600 ${tam()}px ${LETRA}`;
  const ancho=x.measureText(m.texto).width+26,n=carriles(),paso=W/n;
  let cx=m.carril<0?W/2:paso*(Math.min(m.carril,n-1)+.5);
  cx=Math.max(ancho/2+4,Math.min(W-ancho/2-4,cx));
  return{cx,cy:18+m.y*(suelo()-34),ancho,alto:tam()+16};
 }
 const casas=()=>[.2,.5,.8].map(f=>f*W);
 const telescopio=()=>[W*.35,suelo()-14];
 function montanas(){
  x.fillStyle="#1d2b57";x.beginPath();x.moveTo(0,H);
  [[0,.74],[.1,.62],[.18,.68],[.3,.5],[.38,.6],[.46,.52],[.58,.66],[.72,.56],[.82,.66],[.92,.6],[1,.7],[1,1]].forEach(([a,b])=>x.lineTo(a*W,b*H));x.fill();
  // Nieve en las puntas
  x.fillStyle="#dfe8ff";[[.3,.5],[.46,.52],[.72,.56]].forEach(([a,b])=>{const u=W*.022,v=H*.034;x.beginPath();x.moveTo(a*W,b*H);x.lineTo(a*W+u,b*H+v);x.lineTo(a*W+u*.3,b*H+v*.7);x.lineTo(a*W-u*.2,b*H+v*1.1);x.lineTo(a*W-u*1.1,b*H+v*1.25);x.fill()});
  x.fillStyle="#10182f";x.fillRect(0,suelo(),W,H);
 }
 function casa(cx,luz){
  const y=suelo();x.fillStyle="#7a4a36";x.fillRect(cx-22,y-22,44,24);
  x.fillStyle="#b5563a";x.beginPath();x.moveTo(cx-28,y-22);x.lineTo(cx,y-40);x.lineTo(cx+28,y-22);x.fill();
  x.fillStyle=luz?"#ffd76a":"#2a2436";x.fillRect(cx-14,y-15,10,10);x.fillRect(cx+4,y-15,10,10);
 }
 function dibujar(dt){
  const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,"#0a1030");g.addColorStop(1,"#33407c");x.fillStyle=g;x.fillRect(0,0,W,H);
  x.fillStyle="#ffffff70";fondo.forEach(([a,b,r])=>x.fillRect(a,b,r,r));
  // Estrellas ganadas: una constelación por ola.
  const olas={};estrellas.forEach(e=>{e.t=Math.min(1,e.t+dt*(quieto?9:1.4));(olas[e.ola]=olas[e.ola]||[]).push(e)});
  x.strokeStyle="#ffe9a540";x.lineWidth=1;
  Object.values(olas).forEach(l=>{x.beginPath();l.filter(e=>e.t===1).forEach((e,i)=>i?x.lineTo(e.fx*W,e.fy*H):x.moveTo(e.fx*W,e.fy*H));x.stroke()});
  estrellas.forEach(e=>{const s=1-(1-e.t)**3,a=e.x+(e.fx*W-e.x)*s,b=e.y+(e.fy*H-e.y)*s;estrella(a,b,3.5+(1-s)*9)});
  montanas();casas().forEach((c,i)=>casa(c,P&&i<P.vidas));
  // Telescopio
  const [tx,ty]=telescopio(),foco=P&&P.foco?lugar(P.foco):null,ang=foco?Math.atan2(foco.cy-ty,foco.cx-tx):-1.2;
  x.strokeStyle="#9fb0d8";x.lineWidth=3;x.beginPath();x.moveTo(tx,ty);x.lineTo(tx-9,suelo()+2);x.moveTo(tx,ty);x.lineTo(tx+9,suelo()+2);x.stroke();
  x.save();x.translate(tx,ty);x.rotate(ang);x.fillStyle="#e8eefc";x.fillRect(-12,-5,36,10);x.fillStyle="#ffd76a";x.fillRect(22,-6,5,12);x.restore();
  rayos=rayos.filter(r=>(r.t-=dt)>0);rayos.forEach(r=>{x.strokeStyle=`rgba(255,225,130,${Math.min(1,r.t*6)})`;x.lineWidth=3;x.beginPath();x.moveTo(tx+Math.cos(r.a)*26,ty+Math.sin(r.a)*26);x.lineTo(r.x,r.y);x.stroke()});
  if(P)[...P.meteoros].sort((a,b)=>(a===P.foco)-(b===P.foco)).forEach(m=>meteoro(m,m===P.foco));
  chispas=chispas.filter(c=>(c.t-=dt)>0);chispas.forEach(c=>{c.x+=c.vx*dt;c.y+=c.vy*dt;c.vy+=160*dt;x.globalAlpha=Math.min(1,c.t*2);x.fillStyle=c.c;x.fillRect(c.x,c.y,4,4)});x.globalAlpha=1;
  if(golpe>0){golpe-=dt;x.fillStyle=`rgba(255,90,70,${Math.max(0,golpe)*.6})`;x.fillRect(0,0,W,H)}
  if(letrero){x.textAlign="center";x.fillStyle="#fff";x.font=`800 ${W<520?26:38}px ${LETRA}`;x.fillText(letrero,W/2,H*.42);x.textAlign="left"}
 }
 function estrella(a,b,r){x.fillStyle="#ffe9a5";x.beginPath();for(let i=0;i<10;i++){const q=i%2?r*.45:r,t=i*Math.PI/5-Math.PI/2;x.lineTo(a+q*Math.cos(t),b+q*Math.sin(t))}x.fill()}
 function meteoro(m,activo){
  const {cx,cy,ancho,alto}=lugar(m),i=cx-ancho/2,s=cy-alto/2;
  const c=x.createLinearGradient(0,s-46,0,s);c.addColorStop(0,"#ff9d4d00");c.addColorStop(1,activo?"#ffd76acc":"#ff9d4d99");
  x.fillStyle=c;x.beginPath();x.moveTo(cx,s-46);x.lineTo(cx+ancho*.38,s+4);x.lineTo(cx-ancho*.38,s+4);x.fill();
  x.fillStyle=activo?"#2b2350":"#1b1b36";x.strokeStyle=activo?"#ffd76a":m.jefe?"#ff9d4d":"#8794c4";x.lineWidth=activo?3:2;
  x.beginPath();x.roundRect(i,s,ancho,alto,alto/2);x.fill();x.stroke();
  x.font=`600 ${tam()}px ${LETRA}`;x.textBaseline="middle";
  const hecho=m.texto.slice(0,m.i),w=x.measureText(hecho).width;
  x.fillStyle="#8f86b8";x.fillText(hecho,i+13,cy+1);
  x.fillStyle="#fff";x.fillText(m.texto.slice(m.i),i+13+w,cy+1);
  // La letra que toca, subrayada.
  if(activo&&m.texto[m.i]){const l=x.measureText(m.texto[m.i]).width;x.fillStyle="#ffd76a";x.fillRect(i+13+w,cy+tam()*.55,Math.max(l,7),3)}
  x.textBaseline="alphabetic";
 }
 return{
  medir,dibujar,carriles,poner(p){P=p;rayos=[];chispas=[];estrellas=[]},letrero(t){letrero=t},
  rayo(m){const l=lugar(m),[tx,ty]=telescopio();rayos.push({x:l.cx,y:l.cy+l.alto/2,a:Math.atan2(l.cy-ty,l.cx-tx),t:.16})},
  gano(m){
   const l=lugar(m),n=estrellas.filter(e=>e.ola===P.ola).length,total=OLAS[P.ola]+1;
   estrellas.push({x:l.cx,y:l.cy,t:0,ola:P.ola,fx:.05+.23*P.ola+.2*(n/total),fy:.07+.05*((n*7)%5)+.03*(P.ola%2)});
   if(!quieto)for(let i=0;i<16;i++)chispas.push({x:l.cx,y:l.cy,vx:(Math.random()-.5)*260,vy:-Math.random()*170,t:.7,c:i%2?"#ffe9a5":"#ff9d4d"});
  },
  cayo(m){golpe=quieto?.15:.5;const l=lugar(m);if(!quieto)for(let i=0;i<20;i++)chispas.push({x:l.cx,y:suelo()-8,vx:(Math.random()-.5)*300,vy:-Math.random()*220,t:.8,c:"#ff7a5c"})}
 };
}
// Sonidos hechos por el navegador, sin archivos.
const Sonido={
 activo:true,ctx:null,
 tono(f,d,{tipo="sine",v=.07,hasta=f,en=0}={}){
  if(!this.activo)return;
  try{
   const c=this.ctx=this.ctx||new AudioContext();if(c.state==="suspended")c.resume();
   const o=c.createOscillator(),g=c.createGain(),t=c.currentTime+en;o.type=tipo;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(hasta,t+d);
   g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(c.destination);o.start(t);o.stop(t+d);
  }catch(e){}
 },
 letra(n){this.tono([392,440,523,587,659][n%5],.09)},
 mal(){this.tono(150,.14,{tipo:"triangle",v:.09})},
 estrella(){[659,784,1047].forEach((f,i)=>this.tono(f,.16,{en:i*.06}))},
 caida(){this.tono(180,.5,{tipo:"triangle",v:.14,hasta:45})},
 ola(){[523,659,784,1047].forEach((f,i)=>this.tono(f,.22,{en:i*.1}))}
};
