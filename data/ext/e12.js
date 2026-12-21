COURSE.extend("m12", {
  chapters: [
    {
      title: "Explicación ampliada: del programa al estándar de desempeño",
      html: `
<p>El boletín (§5.4.4) identifica cuatro capacidades a entrenar: <strong>confianza, toma de decisiones, coordinación de cabina y conocimiento de sistemas</strong><sup>[1]</sup>. Un programa efectivo traduce cada una en <em>objetivos observables</em>.</p>
<table>
<tr><th>Capacidad</th><th>Ejercicio</th><th>Estándar observable</th></tr>
<tr><td>Confianza</td><td>Aterrizaje en suelo suelto con técnica sin estacionario</td><td>Ejecuta la técnica sin vacilaciones; altura de decisión respetada</td></tr>
<tr><td>Decisión</td><td>Escenario con presión de misión y señales de deterioro</td><td>Declina o cambia de sitio dentro de criterios; verbaliza el porqué</td></tr>
<tr><td>Cabina</td><td>Briefing y callouts con ATO</td><td>Briefing completo; callouts oportunos</td></tr>
<tr><td>Sistemas</td><td>Falla del AFCS/radioaltímetro</td><td>Cambia a modo manual sin pérdida de control</td></tr>
</table>
<h3>Progresión sugerida</h3>
<ol>
<li>Teoría y estudio de casos (este curso).</li>
<li>Simulador: DVE visual → instrumental → IIMC.</li>
<li>Vuelo: técnicas sin estacionario sobre superficie limpia y controlada.</li>
<li>Evaluación y recurrente (semestral).</li>
</ol>
${H.key("Entrenamiento seguro", "<p>Las maniobras de DVE real no deben practicarse en suelo suelto sin controles; usar superficies limpias, simulador y simulación de pérdida con instructor.</p>")}`
    },
    {
      title: "Diseño de sesiones: ejemplos de escenarios y evaluación",
      html: `
<h3>Escenario 1 — Aterrizaje en suelo suelto (simulador)</h3>
<ul>
<li><strong>Objetivo</strong>: elegir técnica, fijar altura de decisión y ejecutar la transición a instrumentos.</li>
<li><strong>Condiciones</strong>: viento calmo, suelo fino, noche con NVG o sin NVG.</li>
<li><strong>Inyecciones del instructor</strong>: nube a 20 ft; el ATO calla; el radioaltímetro falla.</li>
<li><strong>Criterios</strong>: callout de transición en menos de 1 s; control de actitud ±5°; decisión correcta de ascender o continuar.</li>
</ul>
<h3>Escenario 2 — IIMC en ruta</h3>
<ul>
<li><strong>Objetivo</strong>: recuperar el control y salir de IMC.</li>
<li><strong>Inyección</strong>: techo que desciende, entrada en nube a 400 ft AGL.</li>
<li><strong>Criterios</strong>: transición a instrumentos de inmediato, AFCS si existe, comunicación y decisión de salida.</li>
</ul>
<h3>Escenario 3 — Presión de misión</h3>
<ul>
<li><strong>Objetivo</strong>: decisión de no ir o desviar.</li>
<li><strong>Inyección</strong>: médico insiste, TAF marginal, imagen certificada con niebla.</li>
<li><strong>Criterios</strong>: aplica el Go/No-Go de Modena y declina con comunicación clara<sup>[2]</sup>.</li>
</ul>
<h3>Ejemplo de planilla de evaluación</h3>
<table>
<tr><th>Ítem</th><th>No cumple (0)</th><th>Cumple (1)</th><th>Destaca (2)</th></tr>
<tr><td>Briefing</td><td>Incompleto</td><td>Completo</td><td>Completo y adapta a cambios</td></tr>
<tr><td>Técnica</td><td>No acorde al sitio</td><td>Acorde</td><td>Acorde y justificada</td></tr>
<tr><td>Transición a instrumentos</td><td>Tardía</td><td>Oportuna</td><td>Inmediata y estable</td></tr>
<tr><td>Comunicación</td><td>Ausente</td><td>Estándar</td><td>Anticipa y corrige</td></tr>
<tr><td>Decisión de aborto</td><td>Ausente o tardía</td><td>Correcta</td><td>Correcta y verbalizada</td></tr>
</table>
<p>Los puntajes y tolerancias son <em>propuestas didácticas</em>; el estándar definitivo lo fija Instrucción.</p>`
    },
    {
      title: "Recurrente, registros e indicadores del programa",
      html: `
<h3>Frecuencia (propuesta)</h3>
<table>
<tr><th>Actividad</th><th>Frecuencia sugerida</th><th>Registro</th></tr>
<tr><td>Teoría y casos DVE</td><td>Anual</td><td>Constancia y examen</td></tr>
<tr><td>Simulador DVE/IIMC</td><td>Semestral</td><td>Planilla de evaluación</td></tr>
<tr><td>Vuelo con técnicas sin estacionario</td><td>Anual (superficie controlada)</td><td>Registro de instructor</td></tr>
<tr><td>Capacitación del ATO</td><td>Anual</td><td>Registro de charlas</td></tr>
<tr><td>Revisión de casos y reportes</td><td>Trimestral</td><td>Acta SMS</td></tr>
</table>
<h3>Indicadores del programa</h3>
<ul>
<li>% de pilotos y ATO con entrenamiento vigente.</li>
<li>Resultados de evaluación (promedio y dispersión).</li>
<li>Número de reportes de cuasi-accidentes por DVE y acciones cerradas.</li>
<li>Hallazgos de auditoría relacionados con DVE y su cierre.</li>
</ul>
${H.info("Conexión con M13", "<p>Estos registros son la evidencia que pide una auditoría ANAC, de cliente o BARS (ver matriz de cumplimiento).</p>")}
${H.key("Cierre del curso", "<p>El objetivo no es memorizar técnicas, sino <strong>decidir antes, ejecutar sin vacilar y recuperar con instrumentos</strong>. Esa es la secuencia que interrumpe la cadena causal del DVE.</p>")}`
    }
  ],
  quiz: [
    { q: "Un buen estándar de desempeño debe ser:", o: ["General, para que el instructor lo interprete", "Observable y medible", "Basado en la impresión del instructor", "Igual para todas las aeronaves"], a: 1, why: "Si no se puede observar ni medir, no se puede evaluar de forma consistente." },
    { q: "La progresión sugerida termina en:", o: ["Un único curso inicial", "Un examen teórico", "Una certificación definitiva", "Evaluación y recurrente periódica"], a: 3, why: "La competencia se pierde sin práctica: el programa termina en evaluación y entrenamiento recurrente." },
    { q: "La práctica de DVE real en suelo suelto:", o: ["Es la mejor forma de entrenar y debe hacerse con frecuencia", "Es obligatoria antes de operar", "Solo es riesgosa de noche", "Debe evitarse sin controles; usar simulador y superficies controladas"], a: 3, why: "Entrenar en brownout real expone al riesgo que se quiere evitar; se usa simulador y escenarios controlados." },
    { q: "En el escenario de presión de misión, el resultado esperado es:", o: ["Volar igual para no perder la misión", "Decisión conservadora y comunicación clara", "Delegar la decisión final en el médico", "Esperar en la base sin informar a nadie"], a: 1, why: "El escenario evalúa si el piloto resiste la presión y comunica la decisión con claridad." },
    { q: "Los registros del programa de entrenamiento sirven principalmente como:", o: ["Requisito administrativo sin uso práctico", "Reemplazo de la práctica", "Evidencia en auditorías y para el SMS", "Material de marketing"], a: 2, why: "Los registros demuestran el entrenamiento y aportan datos de tendencias al SMS." },
    { q: "Las inyecciones del instructor en simulador buscan:", o: ["Exponer al piloto a fallas y sorpresas controladas", "Asegurar que todos aprueben la sesión", "Reducir la duración de la sesión de simulador", "Reemplazar el briefing previo a la sesión"], a: 0, why: "La sorpresa entrena la reacción, que en el vuelo real no se anuncia." }
  ],
  res: {
    refs: ["JST (2026). Boletín DVE, §5.4.4.", "Modena CEAC. <em>Temario 01</em> y <em>Contenido 01</em> (Go/No-Go, CRM, HTAWS, NVG).", "FAA / EASA. Guías de entrenamiento."],
    links: ["jst", "ehest1", "ehest9", "ehestVideo", "faaHFH", "easaEAR", "icao", "hai", "ushst", "bell", "airbus"],
    videos: ["unusual", "unusual2", "iimcRecover", "nvgTraining", "hemsMission", "lzFull"]
  }
});
