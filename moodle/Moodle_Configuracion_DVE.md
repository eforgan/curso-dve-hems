# Carga en Moodle — Curso «Vuelo HEMS en Entornos Visuales Degradados (DVE)»

**Destinatarios:** pilotos de Modena Air Service, tanto de HEMS como de Offshore. Al matricular, inscribir a ambos grupos (se pueden usar grupos de Moodle «HEMS» y «Offshore» para seguir el avance por separado).

Archivos de esta carpeta (generados desde `data/*.js`; si se edita el contenido, regenerar):

| Archivo | Uso |
|---|---|
| `Libro_M00.zip` … `Libro_M13.zip` | Un zip por módulo, para **Libro → Importar** (un capítulo por archivo HTML) |
| `Libro_ANEXOS.zip` | Anexos A–F como capítulos de un Libro (F: accidentes citados) |
| `Moodle_BancoPreguntas_DVE_HEMS.gift` | 236 preguntas: por módulo, `Mxx …/Examen del módulo` (5) y `Mxx …/Práctica` (resto, 136 en total); `DVE HEMS/Examen final` (30, no repetidas) |

## 1. Estructura del curso
Categoría: **HEMS / Piloto Aeroevacuador / DVE**. Una sección por módulo (0–13) más «Anexos» y «Evaluación final».
Cada sección: 1 actividad **Libro** + 1 **Cuestionario**.

## 2. Importar los libros
1. En la sección: *Añadir actividad → Libro*, nombre «M05 — Técnicas de aterrizaje en DVE», guardar.
2. Dentro del libro: *Administración → Importar* → subir `Libro_M05.zip`, tipo «Cada archivo es un capítulo».
3. Los capítulos quedan ordenados (`00_objetivos` primero). Los estilos están embebidos en cada HTML.
4. Repetir por módulo. Los enlaces externos (anexo E) abren en pestaña nueva.

## 3. Importar las preguntas
*Banco de preguntas → Importar → Formato GIFT → subir el `.gift` → codificación UTF-8.*
Se crean 14 categorías de módulo, cada una con dos subcategorías, y la categoría «Examen final». Cada pregunta lleva identificador (`M05-EX3`, `M05-P07`, `FINAL-M05-1`) y retroalimentación general.

## 4. Cuestionarios (convención de CURSOS_HEMS)
| Parámetro | Módulo | Examen final |
|---|---|---|
| Preguntas | las 5 de `Mxx …/Examen del módulo` | las 30 de `Examen final` (no aparecen en los exámenes de módulo) |
| Intentos | 2 | 1 |
| Tiempo | 10 min | 45 min (igual que la versión web) |
| Aprobación | 80 % | 80 % |
| Orden | barajado (preguntas y respuestas) | barajado |
| Revisión | respuestas visibles tras el 2.º intento | tras cerrar el cuestionario |

Opcional: un cuestionario de **Práctica** por módulo, sin calificación, con preguntas aleatorias de `Mxx …/Práctica`.

## 5. Condiciones de acceso (progresión)
- Módulo *n+1*: restringir por **calificación** del cuestionario del módulo *n* ≥ 80 %.
- Examen final: finalización de los 14 cuestionarios de módulo.
- Certificado (plugin CustomCert): tras aprobar el examen final.

## 6. Notas
- Es **fase teórica complementaria**: no sustituye simulador, vuelo ni el Manual de Operaciones/RFM.
- Los valores marcados «propuesta didáctica» (puntajes del FRAT, tolerancias, horas) deben validarlos el jefe de instrucción y el SMS del operador antes de oficializarlos.
- Revisar con instructor habilitado antes de publicar a alumnos.
- Cada libro incluye un capítulo «Offshore: …» sobre la operación a plataformas desde la Base Magallanes (AM2, AM3, AM5 y AM6). Completar con Operaciones los recuadros «Dato a confirmar» antes de publicar. Para pilotos que no vuelan offshore, esos capítulos pueden ocultarse en el Libro; sus preguntas siguen en la categoría del módulo.
- Las 236 preguntas tienen retroalimentación y la respuesta correcta repartida en las cuatro posiciones; aun así, conviene dejar activado el barajado de respuestas.
- Antes de importar todo, probar un libro (por ejemplo `Libro_M02.zip`, que tiene una figura SVG): según la configuración del sitio, Moodle puede filtrar los estilos `<style>` y los SVG del HTML. Si se pierden, activar «contenido de confianza» para el rol de profesor o ajustar el filtro de HTML.
