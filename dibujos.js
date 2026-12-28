// Teclado y manos en pantalla. Cada dedo tiene su color, y siempre se dice también con palabras.
const COLOR={mi:"#f7b7c5",ai:"#ffd59a",ci:"#fff09a",ii:"#b9ecc0",p:"#dcdcec",id:"#a9e6e4",cd:"#b9d2ff",ad:"#d8c3ff",md:"#f6bdf0"};
const nodo=(tag,clase,texto)=>{const n=document.createElement(tag);if(clase)n.className=clase;if(texto!=null)n.textContent=texto;return n};
function crearTeclado(id){
 const caja=nodo("div","teclado"),teclas={};caja.setAttribute("aria-hidden","true");
 const poner=(fila,code,ancho,dedo)=>{const k=nodo("div","tecla");k.style.flexGrow=ancho;k.style.flexBasis=ancho*10+"px";if(dedo)k.style.background=COLOR[dedo];fila.append(k);(teclas[code]=teclas[code]||[]).push(k);return k};
 TECLADOS[id].filas.forEach(f=>{
  const fila=caja.appendChild(nodo("div","fila"));
  f.forEach(t=>{
   const k=poner(fila,t.code,t.ancho,t.fija?null:DEDO[t.code]);
   if(t.fija){k.classList.add("fija");k.textContent=t.rotulo;return}
   const [a,b,c]=t.signos,letra=/\p{L}/u.test(a.c);
   k.append(nodo("span","base"+(a.muerta?" muerta":""),letra?a.c.toUpperCase():a.c));
   if(!letra)k.append(nodo("span","arriba"+(b.muerta?" muerta":""),b.c));
   if(c&&"@\\~^`áéíóúüñ¿¡".includes(c.c))k.append(nodo("span","alt"+(c.muerta?" muerta":""),c.c));
   if(t.code==="KeyF"||t.code==="KeyJ")k.classList.add("raya");
  });
 });
 const ult=caja.appendChild(nodo("div","fila"));
 [["Ctrl",1.25],["Win",1.25],["Alt",1.25],["Space",6.25],["AltRight",1.25],["Menú",1.25],["Ctrl",2.5]].forEach(([r,a])=>{const k=poner(ult,r,a,r==="Space"?"p":null);if(r!=="Space")k.classList.add("fija");k.textContent=r==="Space"?"espacio":r==="AltRight"?(id==="es"?"AltGr":"AltGr (Alt derecha)"):r});
 caja.marcar=d=>{
  caja.querySelectorAll(".sig").forEach(k=>k.classList.remove("sig"));
  if(!d)return;
  [d.code,...(d.shift?[mayusDe(d.code)]:[]),...(d.altgr?["AltRight"]:[])].forEach(c=>(teclas[c]||[]).forEach(k=>k.classList.add("sig")));
 };
 caja.apretar=(code,si)=>(teclas[code]||[]).forEach(k=>k.classList.toggle("abajo",si));
 return caja;
}
const SVG=(tag,at)=>{const n=document.createElementNS("http://www.w3.org/2000/svg",tag);for(const k in at)n.setAttribute(k,at[k]);return n};
// Dos manos sencillas vistas desde arriba. Se ilumina el dedo que toca.
function crearManos(){
 const s=SVG("svg",{viewBox:"0 0 340 112",class:"manos","aria-hidden":"true"}),partes={};
 const mano=(x,espejo,ids)=>{
  const g=s.appendChild(SVG("g",{transform:`translate(${x} 0)${espejo?" scale(-1 1)":""}`}));
  g.append(SVG("rect",{x:14,y:56,width:88,height:54,rx:22,class:"palma"}));
  [[14,34,30],[37,16,48],[60,8,56],[83,18,46]].forEach(([dx,y,h],i)=>{const r=SVG("rect",{x:dx,y,width:19,height:h,rx:9.5,fill:COLOR[ids[i]],class:"dedo"});g.append(r);(partes[ids[i]]=partes[ids[i]]||[]).push(r)});
  const t=SVG("rect",{x:100,y:60,width:19,height:44,rx:9.5,fill:COLOR.p,class:"dedo",transform:"rotate(28 109 100)"});g.append(t);(partes.p=partes.p||[]).push(t);
 };
 mano(20,false,["mi","ai","ci","ii"]);mano(320,true,["md","ad","cd","id"]);
 s.marcar=d=>{
  s.querySelectorAll(".sig").forEach(k=>k.classList.remove("sig"));if(!d)return;
  [DEDO[d.code],...(d.shift?[DEDO[mayusDe(d.code)]]:[])].forEach(x=>(partes[x]||[]).forEach(k=>k.classList.add("sig")));
  if(d.altgr)partes.p[1].classList.add("sig");
 };
 return s;
}
// Una persona sentada, de lado.
function dibujoPostura(){
 const s=SVG("svg",{viewBox:"0 0 360 230",class:"postura",role:"img","aria-label":"Persona sentada con la espalda recta, los codos doblados, los pies en el suelo y la pantalla a la altura de los ojos"});
 const L=(d,c,w)=>s.append(SVG("path",{d,fill:"none",stroke:c,"stroke-width":w,"stroke-linecap":"round","stroke-linejoin":"round"}));
 L("M20 216H345","#b9c6bd",4);                                   // suelo
 L("M70 78V150H132M100 150V214M78 214H124","#7b8f84",8);          // silla
 L("M190 128H330M318 128V214","#a9763f",8);                       // mesa
 L("M270 124V104M252 124H288","#3b4a44",6);L("M262 40V104","#3b4a44",10); // pantalla
 L("M196 121H238","#3b4a44",6);                                   // teclado
 L("M94 140H160V206H178","#35589a",20);                           // piernas y pie
 L("M94 138V82","#17755b",28);                                    // espalda
 L("M98 84L108 122L200 114","#f0b98d",11);                        // brazo
 s.append(SVG("circle",{cx:100,cy:42,r:22,fill:"#f0b98d"}));L("M80 40Q82 18 104 20Q118 22 121 32","#3a2a20",9);
 s.append(SVG("circle",{cx:112,cy:42,r:2.6,fill:"#222"}));
 L("M122 42H250","#c2571a",2);s.lastChild.setAttribute("stroke-dasharray","5 6");
 const t=(x,y,m)=>{const n=SVG("text",{x,y,"font-size":13,fill:"currentColor"});n.textContent=m;s.append(n)};
 t(136,34,"ojos al frente");t(112,100,"codo doblado");t(200,206,"pies en el suelo");t(6,66,"espalda");t(6,80,"recta");
 return s;
}
