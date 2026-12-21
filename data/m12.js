COURSE.add({
  id: "m12", n: 12, hours: 10,
  title: "Programa de entrenamiento, evaluación y mejora continua",
  subtitle: "Plan gradual en tierra, simulador y vuelo; estándares, debriefing y SMS",
  objectives: [
    "Diseñar un programa gradual de entrenamiento DVE (visual → instrumental)",
    "Definir estándares de desempeño, criterios de aprobación y registros",
    "Integrar los datos de entrenamiento y reportes al SMS y a la cultura justa",
    "Planificar el entrenamiento recurrente según el riesgo"
  ],
  chapters: [
    {
      title: "Las cuatro capacidades del boletín y su desarrollo",
      html: `
<p>El boletín (§5.4.4) recomienda a las unidades aéreas <strong>incorporar prácticas sistemáticas de aterrizaje y despegue directos (sin estacionario)</strong> en el entrenamiento: primero en <strong>condiciones visuales</strong> y luego, una vez consolidadas, en <strong>condiciones instrumentales</strong>, con uso de <strong>tablas de rendimiento</strong> para calcular la máxima potencia disponible. El entrenamiento debe ser <strong>gradual</strong> y orientado a cuatro capacidades:</p>
<table>
<tr><th>Capacidad</th><th>Qué es</th><th>Cómo entrenarla</th></tr>
<tr><td><strong>Autoconfianza</strong></td><td>Incide la experiencia previa y el rol en la misión</td><td>Progresión escalonada, éxito en ejercicios simples antes de los complejos; retroalimentación positiva</td></tr>
<tr><td><strong>Toma de decisiones</strong></td><td>Reconocer desviaciones y corregir en lapsos breves</td><td>Escenarios con pérdida de visual en simulador (cuando las capacidades lo permitan) para familiarizarse con las sensaciones</td></tr>
<tr><td><strong>Coordinación de cabina</strong></td><td>Estructura clara de trabajo; CRM</td><td>Crew briefing, callouts, roles; ejercicios con el equipo médico y ATO</td></tr>
<tr><td><strong>Conocimiento de sistemas</strong></td><td>Comportamiento del helicóptero, sistemas de ayuda y respuesta a comandos</td><td>Estudio del AFCS, tablas de performance, límites del RFM</td></tr>
</table>`
    },
    {
      title: "Plan de entrenamiento propuesto (Modena HEMS)",
      html: `
<table>
<tr><th>Fase</th><th>Contenido</th><th>Medio</th><th>Horas sugeridas</th><th>Criterio de paso</th></tr>
<tr><td>0. Teoría</td><td>Módulos 0–12 de este curso; examen &ge; 80 %</td><td>Online</td><td>~100 (estudio)</td><td>Examen final</td></tr>
<tr><td>1. Procedimientos en tierra</td><td>Briefing, callouts, roles, tarjetas; cabina estática con ATO</td><td>Aula/cabina</td><td>3</td><td>Fraseología sin errores</td></tr>
<tr><td>2. Simulador (FFS o FTD)</td><td>Aproximaciones y despegues DVE; pérdida de visual a distintas alturas; uso del AFCS; IIMC</td><td>Simulador</td><td>4–6</td><td>Mantener actitud ±; toque/aborto seguro según el estándar</td></tr>
<tr><td>3. Vuelo visual con instructor</td><td>Aproximación alta y toque, corrida, estacionario alto, despegue con velocidad/máxima performance (sobre superficie preparada)</td><td>Aeronave real</td><td>3–4</td><td>Ejecución estable y segura en tres sitios</td></tr>
<tr><td>4. Vuelo con simulación instrumental</td><td>Las mismas maniobras con “foggles”/cortina y piloto de seguridad</td><td>Aeronave real</td><td>2–3</td><td>Transición a instrumentos &lt; 2 s; control de actitud</td></tr>
<tr><td>5. Escenarios HEMS</td><td>Sitio no preparado, noche, NVG, con tripulación completa y briefing</td><td>Aeronave + simulador</td><td>2–3</td><td>Gestión completa de recursos</td></tr>
<tr><td>6. Recurrente</td><td>Semestral en simulador; anual en vuelo; después de eventos o ausencias prolongadas</td><td>Mixto</td><td>2–3 por ciclo</td><td>Sin pérdida de estándares</td></tr>
</table>
${H.info("Valores de referencia", "<p>Las horas y los criterios de la tabla son <strong>sugerencias didácticas</strong> (no vienen de una norma). El operador, su instructor jefe y la autoridad definen los programas aprobados.</p>")}
<h3>Estándares de ejecución (propuestos)</h3>
<ul>
<li>Altura: ±10 ft en estacionario alto; ±50 ft en tramos de aproximación.</li>
<li>Velocidad: ±5 kt.</li>
<li>Rumbo: ±5° (±10° en fase de salida de nube).</li>
<li>Régimen: 300–400 ft/min ±100.</li>
<li>Toque: sin deriva lateral perceptible; sin rebote; contacto &lt; 100 ft/min vertical.</li>
<li>Gestión: briefing completo, callouts correctos, aborto cuando se cumple el criterio.</li>
</ul>`
    },
    {
      title: "Evaluación, debriefing y mejora continua",
      html: `
<h3>Debriefing</h3>
<ol>
<li><strong>Hechos</strong>: qué se hizo (con datos de vuelo si hay).</li>
<li><strong>Análisis</strong>: por qué; qué se vio, qué se sintió.</li>
<li><strong>Aplicación</strong>: qué haré distinto.</li>
<li><strong>Cierre</strong>: recordatorio de reglas del operador.</li>
</ol>
<h3>Integración con el SMS</h3>
<ul>
<li>Reportar cuasi-accidentes de DVE con formulario simple; analizarlos; compartir lecciones (cultura justa).</li>
<li>Indicadores: % de aproximaciones a sitios no preparados con análisis previo; n.º de abortos por DVE; n.º de reportes; horas de entrenamiento/piloto; tiempo medio de transición a instrumentos.</li>
<li>Revisar el Bowtie cada seis meses con datos.</li>
<li>Incorporar proveedores de apoyo (bomberos, policía) al ciclo de lecciones.</li>
</ul>
<h3>Examen práctico: ítems evaluados</h3>
<table>
<tr><th>Ítem</th><th>No satisfactorio</th><th>Satisfactorio</th><th>Destacado</th></tr>
<tr><td>Análisis del sitio</td><td>Omite factores</td><td>Evalúa los cuatro grupos</td><td>Propone mitigaciones y alternativas</td></tr>
<tr><td>Selección de técnica</td><td>No justifica</td><td>Justifica con terreno y potencia</td><td>Prepara plan B</td></tr>
<tr><td>Ejecución</td><td>Fuera de tolerancia</td><td>Dentro de tolerancia</td><td>Precisa y suave</td></tr>
<tr><td>Transición a instrumentos</td><td>&gt; 3 s o con sobrecorrección</td><td>&le; 2 s</td><td>Inmediata y estable</td></tr>
<tr><td>CRM</td><td>Sin callouts</td><td>Callouts correctos</td><td>Proactivo y claro</td></tr>
</table>
${H.key("Cierre del curso", "<p>El objetivo no es “aprender a volar en el brownout”, sino <strong>organizar la operación para que el brownout no decida</strong>: elegir el sitio, preparar el terreno, usar la técnica que evita el estacionario, tener a la tripulación coordinada y tener un plan inmediato por instrumentos. Con eso, el piloto transforma un riesgo letal en un peligro gestionado.</p>")}`
    }
  ],
  quiz: [
    { q: "El boletín JST recomienda que las prácticas de aterrizaje/despegue directos se hagan:", o: ["Primero visuales y luego instrumentales", "Primero instrumentales y luego visuales", "Solo instrumentales, en simulador", "Solo visuales, en vuelo real"], a: 0, why: "Primero se domina la maniobra con referencias visuales; después se agrega la componente instrumental." },
    { q: "Las cuatro capacidades del boletín son:", o: ["Autoconfianza, decisión, coordinación y conocimiento de sistemas", "Destreza manual, velocidad de reacción, resistencia y visión", "Navegación, meteorología, comunicaciones y performance", "Liderazgo, disciplina, experiencia y habilitación"], a: 0, why: "Son las cuatro capacidades que el boletín busca desarrollar con el entrenamiento en DVE." },
    { q: "Un criterio de transición a instrumentos satisfactorio sugerido es:", o: ["≤ 10 s", "≤ 2 s", "≤ 0,5 s", "≤ 6 s"], a: 1, why: "Es una propuesta didáctica del curso: transición a instrumentos en 2 segundos o menos tras perder la referencia." },
    { q: "Los estándares numéricos del plan del curso son:", o: ["Obligatorios por la normativa ANAC", "Sugerencias didácticas a validar por el operador", "Valores fijados por el fabricante en el RFM", "Requisitos del estándar BARS"], a: 1, why: "El curso aclara que las planillas, tolerancias y horas son propuestas que deben validar el jefe de instrucción y el SMS." },
    { q: "El SMS se nutre de:", o: ["Sanciones a los pilotos que cometen errores", "Informes de accidentes de otros operadores", "Reportes de cuasi accidentes con cultura justa", "Auditorías externas anuales únicamente"], a: 2, why: "Sin reportes no hay datos, y sin cultura justa nadie reporta." },
    { q: "El objetivo final del programa es:", o: ["Que el piloto pueda aterrizar en cualquier brownout", "Reducir el entrenamiento en simulador", "Obtener la certificación BARS", "Organizar la operación para que el brownout no decida"], a: 3, why: "El objetivo no es la destreza para volar en la nube sino una operación que evita, mitiga y está preparada." },
    { q: "El boletín exige el uso de tablas de rendimiento para:", o: ["Calcular el combustible de reserva para un regreso con viento en contra", "Calcular la máxima potencia disponible en un despegue de alta performance", "Determinar el viento máximo admisible en el sitio de aterrizaje", "Planificar la duración total de la misión y el tiempo de respuesta"], a: 1, why: "Sin saber la potencia disponible no se sabe si el despegue vertical es posible ni con qué margen." }
  ]
});
