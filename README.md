# Curso: Vuelo HEMS en Entornos Visuales Degradados (DVE)

Curso web autónomo (sin dependencias) para los pilotos de Modena Air Service, tanto de HEMS como de Offshore (Base Magallanes).
Eje: Boletín JST "Helicópteros: entornos visuales degradados" (2026), ampliado con EHEST HE1, FSF, AOPA, AIN, NTSB.

## Uso
Abrir `index.html` (algunos navegadores bloquean scripts desde file://; si pasa, servir la carpeta):

    python -m http.server 8000   # luego http://localhost:8000

## Contenido
- 14 módulos (0-13, incluye regulaciones, BARS, Modena HEMS y operación offshore), 123 h estimadas, 236 preguntas. Cada módulo cierra con un examen de 5 preguntas (aprobación 80 %, 4 de 5) y tiene una práctica opcional con el resto de su banco; el examen final tiene 30 preguntas que no aparecen en los exámenes de módulo ni en las prácticas (45 min, 80 %). Las preguntas de examen están en `data/exams.js`.
- Portada con fundamentos, objetivos, destinatarios y cómo aportar mejoras (observaciones, sugerencias y experiencias a eforgan@gruppomodena.com); imágenes de referencia en `img/` (ilustrativas) y logo de Modena Air Service. Diseño responsivo para celular, tablet y PC.
- Anexos: análisis del boletín, tarjeta de briefing, callouts, glosario, bibliografía y fichas de los accidentes citados (anexo F).
- Cada módulo que menciona un accidente o incidente termina con un capítulo de fichas: qué pasó y qué concluyó la investigación (data/ext/accidentes.js).
- Certificado imprimible. Progreso en localStorage del navegador.
- `data/mNN.js`: un archivo por módulo (editar ahí el contenido). `data/ext/eNN.js`: ampliaciones por módulo. `data/ext/bars.js`: mapa de controles BARS (FSF) aplicados al DVE y operación de Modena HEMS (M13 y capítulos «Conexión BARS» en M3, M4, M7, M8, M9, M10, M12). `data/ext2/`: segunda ampliación (dic. 2026) para que cada módulo duplique su extensión original: un capítulo «Ampliación» en M1–M9, M11 y M12 con explicaciones, ejemplos trabajados, casos analizados y citas, más 33 preguntas; `x00_catalogo.js` agrega enlaces y videos al catálogo y la función `AMPLIAR`, que suma recursos sin borrar los existentes. `data/ext/offshore.js`: operación offshore a plataformas desde la Base Magallanes (Cabo Vírgenes, Estrecho de Magallanes; cliente PSM, plataformas AM2, AM3, AM5 y AM6, AW109, VFR RAAC 135): un capítulo «Offshore» en cada módulo (M0–M13) que aplica su tema a los DVE sobre el mar (mar sin textura, «agujero negro», niebla marina, rocío salino, helicubierta), con los casos G-BHYB, G-BLUN, G-REDU y el incendio de la AM-2, más 32 preguntas. Integra los controles de BARS OHO de `bars.js` sin repetirlos; lo que no tiene fuente pública queda marcado «Dato a confirmar». Cada módulo termina con el capítulo «Recursos» (referencias, organizaciones y documentos, videos de YouTube). `app.js`, `styles.css`, `index.html`: motor.

## Pendiente de verificar (ver aviso en el curso)
No se pudo leer: FAA-H-8083-21B (403), tabla SPA.HEMS.120, tabla 14 CFR 135.609. Por eso el curso NO reproduce tablas de mínimos meteorológicos.
Las planillas de puntaje (M4), estándares y horas (M12) son propuestas didácticas, no normativa.

## Regenerar archivos de Moodle

    node tools/generar_moodle.js

Lee `data/*.js` y reescribe `moodle/` (GIFT + zips de Libro). Requiere Node y Python 3.

## BARS: versiones citadas
La numeración de controles BARS sale de los textos públicos de FSF: *Implementation Guidelines* v6 (nov. 2016) y *Offshore Helicopter Operations* v3 (dic. 2016). Las versiones vigentes (BARS v11, OHO v6) se descargan con registro en https://flightsafety.org/bars/the-bar-standards-and-manuals/ y pueden renumerar controles: cotejar antes de una auditoría.
