# Marginalia

Cuaderno de notas para escritura creativa. Una sola página web, sin servidor: las notas, los audios y las fotos se guardan solo en el propio dispositivo.

## Instalar
Abre el enlace en **Safari** (iPhone) → Compartir → **Añadir a pantalla de inicio**. No caduca y funciona sin conexión.

## Qué hace
- Notas por tipo: idea, frase, palabra, cita, personaje, escena y borrador.
- Proyectos (Monty, Microrrelatos…) y etiquetas, con buscador y filtros. Favoritas.
- Nota de voz con transcripción automática cuando el navegador lo permite.
- Texto desde foto: haces una foto a una página y la app lee el texto (OCR en español con [Tesseract.js](https://github.com/naptha/tesseract.js), licencia Apache 2.0). Necesita conexión la primera vez.
- Citas con autor, obra y página; palabras con significado y enlace a la RAE.
- Chispa: una nota al azar o un reto que mezcla dos notas.
- **Recortes**: artículos y recortes de prensa con enlace, titular, medio, fecha, notas y PDF o capturas adjuntos, clasificados por proyecto (y exportados con él).
- **Notas generales** (pestaña aparte, no se mezclan con la escritura): claves, dónde está el coche (un toque guarda la ubicación con enlace «Cómo llegar»), compras y varias; se pueden fijar arriba, ocultar el texto y añadir una foto.
- Exportar un proyecto como texto y copia de seguridad en un archivo .json (incluye audios y fotos).

## Archivos
`index.html` (toda la app), `manifest.json` e `icon-*.png` (icono), `sw.js` (funciona sin conexión).
