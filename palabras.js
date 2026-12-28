// Palabras y frases propias, aptas para menores. El juego elige solo las que se escriben con las teclas ya aprendidas.
// "palabras" va separado por espacios; "frases", por barras |.
const TEXTOS={
es:{palabras:`sal sala salsa falda faja alas salada asada alada jalada faldas salas las dalas añada
 higo hijo hija hada hielo helada lee leída aldea idea isla silla sigla siega siglo seda dije dale jefe eje fe gel hiel aseada agile
 regla tigre tierra tarde risa fruta fuerte teja tijera grillo ruta agua lluvia estrella tren trigo tela letra reja aula huerta selva suelta gusto guitarra harina jugar rey ley ayer yate ayuda yegua yeso tarea lista fiesta salida galleta arte
 queso quieto quinua oro oso hoja ojo perro pelota pato parque papa pollo puerta puesto pueblo plaza plato poeta sopa ropa agosto techo río oreja otro orilla kilo kiosco web wifi parada postre quiere poquito proyecto trabajo flauta flor fuego
 casa cama camino cielo ciencia cometa cuento cuaderno cueva colibri vaca vela viento verano ventana vida volcanes vicuña barco balde barrio bosque bueno blanco burbuja nube nieve nido nuevo noche nota mano mapa mar mesa mono mundo montaña manzana minuto moneda llama llanura alpaca puma parabas tapir cuerda lana telar charango zampoña quena teclado pantalla planeta luna sombra cebra conejo gato ballena abeja hormiga mariposa rana sapo tortuga amigo amiga familia hermano hermana abuela abuelo escuela maestra alumno libro lectura palabra juego jugamos merienda naranja pera uva banana durazno pan leche miel choclo cocina carpintero astronauta cohete lámina
 zapato zorro taza pozo lazo azul arroz cabeza pizarra corazones examen taxi texto saxofonista extra mexicano buzo zapallo trenza plaza raza lapicero luz feliz paz voz ajedrez excursiones
 árbol avión balón café camión canción cóndor corazón día débil difícil fácil fútbol fósforo jardín lápiz límite león limón lámpara música máquina médico mágico maíz melón número océano país pájaro película plátano página público química ratón rápido río rincón sábado salón sofá sílaba tío tía teléfono túnel último útil único volcán
 pingüino cigüeña vergüenza paragüero bilingüe agüita
 Bolivia Sucre Oruro Tarija Beni Pando Cochabamba Chuquisaca Illimani Sajama Titicaca Uyuni Tupiza Trinidad Cobija Tiwanaku Samaipata Toro Coroico Potosí Quillacollo Yacuiba Riberalta Warnes Montero Villamontes América Marte Venus Saturno Tierra Urano Neptuno
 ¡Hola! ¿Qué? ¿Cómo? ¿Dónde? ¡Vamos! ¿Cuándo? ¡Bravo! ¿Quién? ¡Gracias! ¿Listo? ¡Genial!
 1825 2026 365 24 60 100 1000 12 7 9 50 48 3600 1492 1969 80 75
 10:30 7:45 (casa) (norte) (sur) "hola" "sol" y/o km/h alumno@example.com mi_tarea hoja_1 nota: lista:`,
 frases:`la llama come pasto|el lago brilla de noche|mi casa tiene ventanas|la luna sale tarde|una vaca toma agua|el gato duerme en la silla|tres tristes tigres|la lluvia moja la calle|hoy leo un cuento|el perro corre feliz|la abuela cocina choclo|vamos a jugar al parque
 |pan, queso y leche|rojo, amarillo y verde|la llama, la alpaca y el zorro|leo, escribo y juego.|La Paz tiene cerros altos.|El lago Titicaca es muy grande.|Santa Cruz de la Sierra|Mi hermana toca la quena.|En Oruro hay carnaval.
 |El cóndor vuela muy alto.|Mañana iré a la montaña.|El colibrí es muy rápido.|La música suena en la plaza.|El salar está en Potosí.|¿Qué hora es?|¿Cómo te llamas?|¡Qué lindo día!|¿Dónde está mi lápiz?|¡Vamos a jugar!|El pingüino vive en el sur.
 |6 de agosto de 1825|16 de julio de 1809|10 de febrero|24 horas y 60 minutos|Un año tiene 365 días.|Compra: pan, queso y miel.|La clase es a las 10:30.|Dijo "hola" y se fue.|Lee la nota (es corta).`},
en:{palabras:`sad dad fall ask lad salad flask all falls asks add adds lads
 he she his hill hide side slide glide field shield leaf life like lake hike high egg eggs leg head heel seal sail said idea ideal dish fish shelf jail glad flag
 the this that these three tree true truth street star start stars story study sister trust try yes yellow year rule ruler turtle tiger light right night rice yard fruit guitar just hurry dirty thirty letter river rest read ready reader great
 queen quiet quite quit water world word work wood wolf wall window we were who what where why show slow owl flower power pilot paper people purple pretty party plate play please park pot potato top stop shop sheep sleep group outside today two too floor door other order police report open orange piano quilt
 cat cow cloud clock class color cold cake car card circle city chicken cheese child children voice visit village violin very seven eleven brave bread breakfast brother blue black bird big bike bear beach book bottle button baby banana apple never new nice nine nose north name music moon month morning mountain mouse mother milk monkey computer keyboard screen planet comet rocket space winter summer spring autumn number animal rabbit elephant dolphin penguin butterfly lemon melon garden kitchen bedroom dinner lunch family friend teacher student pencil notebook school science history dance swim run jump climb drive write listen speak learn
 box fox six mix next taxi exit zoo zero zebra lazy dizzy puzzle prize pizza size frozen amazing expert explore extra
 Monday Tuesday Wednesday Thursday Friday Saturday Sunday January April May June July August October English Spanish Bolivia London Canada Mars Venus Saturn Earth Jupiter Neptune
 don't can't isn't it's I'm we're you're didn't let's that's he's she's won't they're I'll what's
 Hello! What? Where? When? Wow! Great! Ready? Who? Why? Yes! Stop! "Hi" "yes"
 1825 2026 365 24 60 100 1000 12 7 9 50 48 3600 1492 1969 80 75
 10:30 7:45 (home) (north) well-known ice-cream my_file page_1 student@example.com list: note:`,
 frases:`the cat is on the table|my dog likes water|we live in a big house|she reads a good book|the sky is very blue|birds fly in the morning|my brother plays the guitar|a fish swims in the lake|it is cold in winter|bread and cheese for lunch|the moon is bright tonight
 |red, green and blue|one, two, three, go|a fox, a bear and a wolf|I live in Bolivia.|My name is on the list.|We play on Saturday.|She speaks English and Spanish.|The Earth goes around the Sun.|I don't know.|It's a sunny day.|We're good friends.|She can't find her pencil.
 |What time is it?|Where is the library?|How are you today?|Let's go to the park!|Do you like music?|She said "hello" to me.|I am 12 years old.|A year has 365 days.|24 hours and 60 minutes|The class starts at 10:30.|Bring two things: a pen and a book.|Read the note (it's short).`}};
for(const t of Object.values(TEXTOS)){t.palabras=[...new Set(t.palabras.split(/\s+/).filter(Boolean))];t.frases=t.frases.split("|").map(f=>f.trim())}
// La última lección de US International practica palabras en español.
const ESPANOL=/[áéíóúüñ¿¡]/;
TEXTOS.en.enEspanol={palabras:TEXTOS.es.palabras.filter(w=>ESPANOL.test(w)),frases:TEXTOS.es.frases.filter(w=>ESPANOL.test(w))};
