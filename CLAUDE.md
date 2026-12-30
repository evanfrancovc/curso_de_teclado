# Curso de Teclado: guía para agentes

Las reglas completas están en el `CLAUDE.md` del repositorio de la página principal (`<usuario>.github.io`, del mismo dueño que este). **Léelo antes de cambiar algo.** La hoja de ruta (`HOJA_DE_RUTA.md`) y el traspaso (`docs/TRASPASO.md`) están en ese mismo repositorio.

## Lo propio de este curso

- `teclados.js` dice qué escribe cada tecla, qué dedo la toca y cómo se forman las tildes. `lecciones.js` tiene las lecciones; `palabras.js`, las palabras y frases; `ejercicios.js`, las líneas de práctica y las reglas del juego, sin dibujos; `entrada.js` recibe lo que se escribe; `dibujos.js`, el teclado y las manos; `cielo.js`, el dibujo y los sonidos del juego; `index.html` lo junta.
- Las teclas se nombran por su lugar (`event.code`), no por su letra. Una tecla muerta no escribe nada hasta la siguiente.
- `entrada.js` lee un campo de texto para que funcionen las tildes de cada computadora. No lo cambies por `keydown` solo: fallan Mac, Linux y el celular.
- El juego elige las palabras que se escriben con las teclas ya aprendidas. Escríbelas con su tilde: si le falta, sale mal escrita en una lección temprana. Aptas para menores, y sin grupos de letras que formen malas palabras.
- Dos palabras en el cielo nunca empiezan con la misma letra.
- Después de cambiar teclas, lecciones o palabras, comprueba con un programa que cada línea se puede escribir con `pasos()` y que una partida se puede ganar a la velocidad que dice.
- No cambies el `id` de una lección: el avance usa `es-tildes`, `en-base`, `es-juego`. Si agregas una, pon su nombre en `RONDAS`, en el `index.html` de la página principal.
- El avance vive en `public.progress` con `course = "teclado"`, y en `localStorage` con el prefijo `teclado:`. En una práctica se guarda la precisión sobre 100; en el juego, las estrellas. `teclado:opciones` es de cada dispositivo y no va a la cuenta.
- Un solo camino, abierto a todos: no lo bloquees por curso.
- El juego se inspira en ZType: no copies su nombre, dibujos, sonidos ni código.
- `manual.html` es el manual para quien usa el curso (alumnos y papás); su estilo está en `comun/v1/manual.css` de la página principal. Si cambias un botón, una pantalla o una regla del curso, corrige también el manual. Cabe en dos hojas.

## Lo mínimo, si no puedes abrir las reglas completas

- Habla en español sencillo. "👨" marca lo que decide el papá.
- Este repositorio es público: sin claves secretas, contraseñas, nombres, correos ni datos de usuarios.
- Pregunta antes de cambiar la base de datos, borrar, instalar o publicar. Publica solo lo probado.
- Si aparece una herramienta nueva e importante, propone un material corto para `aprende/` en la página principal (máximo uno por fase).
