// Recibe lo que se escribe. Dos formas:
//  normal: la computadora decide qué sale (se lee de un campo de texto, y por eso las tildes funcionan).
//  simulada: se mira el lugar de cada tecla y el curso escribe lo que saldría en el teclado elegido.
function crearEntrada(campo,op){
 const {teclado,letra,borrar,escape,pulsada=()=>{},soltada=()=>{},muerta=()=>{},aviso=()=>{}}=op; // op.simular puede cambiar mientras se juega.
 let hechos=0,acento="",altDer=false,avisado=false;
 const T=TECLADOS[teclado];
 function ponerAcento(a){acento=a;muerta(a)}
 function leer(componiendo){
  const v=campo.value;hechos=Math.min(hechos,v.length);
  let nuevo=v.slice(hechos);
  // En Mac y Linux la tilde se ve en el campo mientras espera su letra: todavía no cuenta.
  if(componiendo&&/[´`¨^~'"]$/.test(nuevo))nuevo=nuevo.slice(0,-1);
  hechos+=nuevo.length;
  [...nuevo.normalize("NFC")].forEach(letra);
  if(!componiendo){campo.value="";hechos=0}
 }
 campo.addEventListener("input",e=>leer(e.isComposing));
 campo.addEventListener("compositionend",()=>leer(false));
 campo.addEventListener("paste",e=>e.preventDefault());campo.addEventListener("drop",e=>e.preventDefault());
 campo.addEventListener("keyup",e=>{if(e.code==="AltRight"){altDer=false;if(op.simular)e.preventDefault()}soltada(e.code)});
 campo.addEventListener("blur",()=>{altDer=false;ponerAcento("")});
 campo.addEventListener("keydown",e=>{
  if(e.code==="AltRight"){altDer=true;if(op.simular)e.preventDefault();return}
  if(e.key==="Escape"){e.preventDefault();escape();return}
  if(e.key==="Backspace"){if(!e.isComposing){e.preventDefault();ponerAcento("");borrar()}return}
  if(e.key==="Enter"){e.preventDefault();return}
  const altgr=altDer||e.getModifierState("AltGraph");
  if(e.metaKey||((e.ctrlKey||e.altKey)&&!altgr))return;
  const signos=T.teclas[e.code],espacio=e.code==="Space";
  if(!signos&&!espacio)return;
  // Una tecla que se queda apretada no cuenta como muchos errores.
  if(e.repeat){e.preventDefault();return}
  const bloq=e.getModifierState("CapsLock");
  pulsada(e.code,bloq);
  if(op.simular){
   e.preventDefault();
   if(espacio){const a=acento;ponerAcento("");letra(a||" ");return}
   let s=signos[altgr?2:e.shiftKey?1:0];if(!s)return;
   if(!s.muerta&&bloq&&s.c.length===1&&s.c.toLowerCase()!==s.c.toUpperCase())s={c:e.shiftKey?s.c.toLowerCase():s.c.toUpperCase()};
   const a=acento;
   if(s.muerta){ponerAcento(a?"":s.c);if(a){letra(a);letra(s.c)}return}
   ponerAcento("");
   [...(a?unir(a,s.c):s.c)].forEach(letra);
   return;
  }
  // ¿La computadora está puesta en otro teclado? Se ve en las teclas que cambian de uno a otro.
  const s=!espacio&&signos[e.shiftKey?1:0];
  if(s&&!avisado&&!altgr&&!acento&&e.key!=="Unidentified"&&e.key!=="Process"&&(s.muerta?e.key!=="Dead":e.key==="Dead"||(e.key.length===1&&e.key.toLowerCase()!==s.c.toLowerCase()))){
   avisado=true;aviso(e.key==="Dead"?"una tilde":e.key,s.c);
  }
  ponerAcento(e.key==="Dead"&&s&&s.muerta?s.c:"");
 });
 return{enfocar(){campo.focus({preventScroll:true})}};
}
