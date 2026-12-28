// Los dos teclados del curso. Cada tecla se nombra por su lugar ("code" del navegador), no por lo que tiene pintado.
// Cada una dice qué escribe sola, con Mayús y con AltGr. "m" antes de un signo = tecla muerta: no escribe nada hasta la tecla siguiente.
const TECLADOS={
 es:{nombre:"Español latinoamericano",corto:"Español",filas:[
  ["Backquote:| ° ¬","Digit1:1 !","Digit2:2 \"","Digit3:3 #","Digit4:4 $","Digit5:5 %","Digit6:6 &","Digit7:7 /","Digit8:8 (","Digit9:9 )","Digit0:0 =","Minus:' ? \\","Equal:¿ ¡","*Backspace:⌫:2"],
  ["*Tab:Tab:1.5","KeyQ:q Q @","KeyW:w W","KeyE:e E","KeyR:r R","KeyT:t T","KeyY:y Y","KeyU:u U","KeyI:i I","KeyO:o O","KeyP:p P","BracketLeft:m´ m¨","BracketRight:+ * ~","*Enter:Enter:1.5"],
  ["*CapsLock:Bloq Mayús:1.75","KeyA:a A","KeyS:s S","KeyD:d D","KeyF:f F","KeyG:g G","KeyH:h H","KeyJ:j J","KeyK:k K","KeyL:l L","Semicolon:ñ Ñ","Quote:{ [ m^","Backslash:} ] m`","*Enter2::1.25"],
  ["*ShiftLeft:Mayús:1.25","IntlBackslash:< >","KeyZ:z Z","KeyX:x X","KeyC:c C","KeyV:v V","KeyB:b B","KeyN:n N","KeyM:m M","Comma:, ;","Period:. :","Slash:- _","*ShiftRight:Mayús:2.75"]]},
 en:{nombre:"Inglés US International",corto:"Inglés",filas:[
  ["Backquote:m` m~","Digit1:1 ! ¡","Digit2:2 @ ²","Digit3:3 # ³","Digit4:4 $ ¤","Digit5:5 % €","Digit6:6 m^ ¼","Digit7:7 & ½","Digit8:8 * ¾","Digit9:9 ( ‘","Digit0:0 ) ’","Minus:- _ ¥","Equal:= + ×","*Backspace:⌫:2"],
  ["*Tab:Tab:1.5","KeyQ:q Q ä","KeyW:w W å","KeyE:e E é","KeyR:r R ®","KeyT:t T þ","KeyY:y Y ü","KeyU:u U ú","KeyI:i I í","KeyO:o O ó","KeyP:p P ö","BracketLeft:[ { «","BracketRight:] } »","Backslash:\\ | ¬:1.5"],
  ["*CapsLock:Caps Lock:1.75","KeyA:a A á","KeyS:s S ß","KeyD:d D ð","KeyF:f F","KeyG:g G","KeyH:h H","KeyJ:j J","KeyK:k K","KeyL:l L ø","Semicolon:; : ¶","Quote:m' m\" ´","*Enter:Enter:2.25"],
  ["*ShiftLeft:Shift:2.25","KeyZ:z Z æ","KeyX:x X","KeyC:c C ©","KeyV:v V","KeyB:b B","KeyN:n N ñ","KeyM:m M µ","Comma:, < ç","Period:. >","Slash:/ ? ¿","*ShiftRight:Shift:2.75"]]}};
const DEDOS={mi:"meñique izquierdo",ai:"anular izquierdo",ci:"dedo medio izquierdo",ii:"índice izquierdo",p:"pulgar",id:"índice derecho",cd:"dedo medio derecho",ad:"anular derecho",md:"meñique derecho"};
const DEDO={Space:"p",AltRight:"p"};
Object.entries({mi:"Backquote Digit1 KeyQ KeyA KeyZ IntlBackslash ShiftLeft",ai:"Digit2 KeyW KeyS KeyX",ci:"Digit3 KeyE KeyD KeyC",ii:"Digit4 Digit5 KeyR KeyT KeyF KeyG KeyV KeyB",
 id:"Digit6 Digit7 KeyY KeyU KeyH KeyJ KeyN KeyM",cd:"Digit8 KeyI KeyK Comma",ad:"Digit9 KeyO KeyL Period",md:"Digit0 KeyP Semicolon Slash Minus Equal BracketLeft BracketRight Quote Backslash ShiftRight"})
 .forEach(([d,t])=>t.split(" ").forEach(k=>DEDO[k]=d));

// Qué letras cambian después de una tecla muerta. Con las demás, el signo sale aparte ('t).
const UNEN={"´":["aeiouyAEIOUY","\u0301"],"'":["aeiouyAEIOUY","\u0301"],"¨":["aeiouyAEIOU","\u0308"],"\"":["aeiouyAEIOU","\u0308"],"`":["aeiouAEIOU","\u0300"],"^":["aeiouAEIOU","\u0302"],"~":["anoANO","\u0303"]};
const seUnen=(acento,c)=>c===" "||UNEN[acento][0].includes(c)||(acento==="'"&&/c/i.test(c));
// Lo que escribe la computadora: acento + letra.
function unir(acento,c){
 if(c===" ")return acento;
 if(acento==="'"&&/c/i.test(c))return c==="c"?"ç":"Ç";
 return seUnen(acento,c)?(c+UNEN[acento][1]).normalize("NFC"):acento+c;
}
for(const t of Object.values(TECLADOS)){
 t.teclas={};t.donde={};t.muertas={};
 t.filas=t.filas.map(f=>f.map(x=>{
  if(x[0]==="*"){const [code,rotulo,ancho]=x.slice(1).split(":");return{code,rotulo,ancho:+ancho,fija:true}}
  const i=x.indexOf(":"),m=x.slice(i+1).match(/^(.*?)(?::([\d.]+))?$/);
  // "Period:. :" también termina en dos puntos: el ancho solo cuenta si hay un número detrás.
  const signos=m[1].split(" ").map(s=>s.length===2&&s[0]==="m"?{c:s[1],muerta:true}:{c:s});
  const tecla={code:x.slice(0,i),signos,ancho:+(m[2]||1)};
  t.teclas[tecla.code]=signos;
  signos.forEach((s,n)=>{const d={code:tecla.code,shift:n===1,altgr:n===2};const l=s.muerta?t.muertas:t.donde;if(!(s.c in l))l[s.c]=d});
  return tecla;
 }));
 t.donde[" "]={code:"Space",shift:false,altgr:false};
}
// Qué teclas hay que tocar para escribir "c". "sigue" es la letra de después: importa con las comillas y el apóstrofo.
function pasos(id,c,sigue=" "){
 const t=TECLADOS[id],d=t.donde[c];
 if(d&&!d.altgr)return[d];
 const [base,marca]=[...c.normalize("NFD")];
 if(marca&&/[aeiou]/i.test(base)){const m=Object.keys(t.muertas).find(a=>UNEN[a]&&UNEN[a][1]===marca);if(m)return[t.muertas[m],t.donde[base]]}
 if(d)return[d];
 if(t.muertas[c])return[t.muertas[c],seUnen(c,sigue)?t.donde[" "]:pasos(id,sigue)[0]];
 return[];
}
// El Mayús se aprieta con la otra mano.
const mayusDe=code=>/i$/.test(DEDO[code]||"")?"ShiftRight":"ShiftLeft";
function rotulo(id,code){const s=TECLADOS[id].teclas[code];return code==="Space"?"la barra espaciadora":s[0].c.toUpperCase()}
// La explicación escrita de esas teclas.
function explicar(id,c,sigue=" "){
 const lista=pasos(id,c,sigue),mayus=id==="es"?"Mayús":"Shift";
 return lista.map((d,i)=>(i?"suelta, y después ":"")+(d.shift?mayus+" + ":d.altgr?"AltGr + ":"")+rotulo(id,d.code)+` (${DEDOS[DEDO[d.code]]})`).join("; ");
}
