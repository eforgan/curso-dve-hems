COURSE.extend("m11", {
  chapters: [
    {
      title: "Método de análisis de casos (aplicable a todos los casos del curso)",
      html: `
<p>Para extraer lecciones de un accidente, no alcanza con identificar “error del piloto”. Se propone un método en cinco pasos<sup>[1]</sup>:</p>
<ol>
<li><strong>Línea de tiempo</strong>: qué se sabía y cuándo.</li>
<li><strong>Decisiones clave</strong>: puntos donde pudo cambiar el resultado.</li>
<li><strong>Barreras</strong>: cuáles existían y cuáles fallaron (queso suizo de Reason).</li>
<li><strong>Factores contribuyentes</strong>: humanos, organizacionales, ambientales, técnicos.</li>
<li><strong>Lección aplicable</strong>: qué control (Bowtie, M13) debería existir.</li>
</ol>
${H.warn("Honestidad sobre las fuentes", "<p>Algunos casos del curso se basan en resúmenes (JST, SKYbrary). Antes de usar los detalles en un debriefing formal, leer el informe original.</p>")}`
    },
    {
      title: "Caso LQ-FKA aplicado con el método",
      html: `
<table>
<tr><th>Paso</th><th>Hallazgo (según la JST)</th></tr>
<tr><td>Barreras ausentes</td><td>Sin riego previo; sin análisis del fenómeno; sin procedimiento nocturno</td></tr>
<tr><td>Apoyo en tierra</td><td>Señalero con capacitación limitada; comunicaciones insuficientes</td></tr>
<tr><td>Experiencia</td><td>Piloto de más de 1.800 h: la experiencia no fue protección<sup>[2]</sup></td></tr>
<tr><td>Lección</td><td>Planificación y apoyo terrestre como controles críticos</td></tr>
</table>
<h3>Cadena de barreras (queso suizo)</h3>
<ol>
<li><strong>Organización</strong>: sin procedimiento de DVE nocturno → agujero.</li>
<li><strong>Planificación</strong>: sitio sin tratamiento antipolvo → agujero.</li>
<li><strong>Apoyo en tierra</strong>: señalero poco entrenado → agujero.</li>
<li><strong>Piloto</strong>: técnica de aproximación con estacionario bajo → agujero.</li>
</ol>
<p>El accidente ocurre cuando los cuatro agujeros se alinean; el arreglo más barato es en los eslabones 1 y 2.</p>
${H.info("Ejercicio", "<p>Reescribí el caso con un control agregado en cada eslabón. ¿Cuál tiene mejor relación costo/efecto?</p>")}`
    },
    {
      title: "Casos S-76B, S-92 y Cibecue aplicados con el método",
      html: `
<h3>S-76B (NTSB/AAR-21/01)</h3>
<p>Decisión de continuar VFR hacia IMC → desorientación → pérdida de control; supervisión de SMS inadecuada del operador como factor contribuyente<sup>[3]</sup>. <em>Decisión clave</em>: el momento de seguir o desviar. <em>Barrera ausente</em>: criterio objetivo de cancelación y supervisión. <em>Control</em>: disparadores tempranos y cultura de no-castigo (M13).</p>
<h3>S-92 (Halifax, 2019)</h3>
<p>Según SKYbrary: DVE offshore con pérdida de control del estado de energía que conduce a vortex ring<sup>[4]</sup>. <em>Decisión clave</em>: la gestión de la velocidad/descenso en la aproximación. <em>Control</em>: criterios de aproximación estabilizada y uso del AFCS.</p>
<h3>Cibecue</h3>
<p>Aterrizaje sobre suelo de tierra con nube en los últimos pies; el piloto conocía el sitio<sup>[2]</sup>. <em>Lección</em>: la familiaridad no reemplaza la altura de decisión ni el plan.</p>
<h3>Cuadro comparativo</h3>
<table>
<tr><th>Caso</th><th>Disparador</th><th>Fase</th><th>Control más eficaz</th></tr>
<tr><td>LQ-FKA</td><td>Brownout nocturno</td><td>Aterrizaje</td><td>Preparación del sitio y procedimiento</td></tr>
<tr><td>Cibecue</td><td>Brownout</td><td>Aterrizaje</td><td>Técnica sin estacionario, altura de decisión</td></tr>
<tr><td>Big Trout Lake</td><td>Whiteout</td><td>Aterrizaje</td><td>Referencias en el suelo, técnica con velocidad</td></tr>
<tr><td>S-76B</td><td>IIMC</td><td>En ruta</td><td>Decisión temprana, SMS</td></tr>
<tr><td>S-92</td><td>DVE offshore</td><td>Aproximación</td><td>Gestión de energía, aproximación estabilizada</td></tr>
</table>`
    }
  ],
  quiz: [
    { q: "El análisis de un caso debería incluir:", o: ["Solo la conclusión oficial y la causa probable del informe", "Solo los errores del piloto y sus antecedentes de vuelo", "Solo los datos técnicos de la aeronave y su mantenimiento", "Línea de tiempo, decisiones, barreras, factores y lección aplicable"], a: 3, why: "Un análisis útil reconstruye qué pasó y por qué, qué barreras fallaron y qué se aplica a la operación propia." },
    { q: "El modelo de Reason (queso suizo) describe:", o: ["Barreras con agujeros que se alinean", "Una cadena de errores de una sola persona", "Una matriz de probabilidad y severidad", "Un árbol de decisiones del piloto"], a: 0, why: "Cada barrera tiene fallas; el accidente ocurre cuando se alinean." },
    { q: "En LQ-FKA, la experiencia de más de 1.800 h del piloto:", o: ["No fue protección suficiente", "Evitó un resultado peor", "Era irrelevante en el informe", "Fue la causa del accidente"], a: 0, why: "La experiencia no reemplaza los controles faltantes de planificación y apoyo." },
    { q: "En el queso suizo, ¿dónde conviene intervenir primero según el análisis de LQ-FKA?", o: ["Solo en el piloto, con más horas de entrenamiento", "En los eslabones organizacionales y de planificación", "Solo en el mantenimiento de la aeronave", "En el señalero, con un reemplazo inmediato"], a: 1, why: "Las fallas latentes (procedimientos, planificación, preparación) son las que abren varios agujeros a la vez." },
    { q: "El factor contribuyente que el NTSB citó en el S-76B además de la decisión del piloto fue:", o: ["Falla del piloto automático", "Hielo en el rotor", "Información meteorológica errónea", "Supervisión de SMS inadecuada del operador"], a: 3, why: "El NTSB señaló también la revisión y supervisión inadecuadas de los procesos de SMS del operador." },
    { q: "Antes de usar los detalles de un caso en un debriefing formal conviene:", o: ["Leer el informe original", "Usar un resumen de prensa", "Basarse en lo que se recuerda del caso", "Usar un video de redes sociales"], a: 0, why: "Los resúmenes pueden simplificar o equivocarse; el informe original es la fuente." }
  ],
  res: {
    refs: ["Reason, J. (1990). <em>Human Error</em> (modelo del queso suizo).", "JST (2026). Boletín DVE, casos LQ-FKA y Cibecue.", "NTSB/AAR-21/01.", "SKYbrary / TSB A19A0055."],
    links: ["jst", "jstLQFKA", "jstRSO", "ntsbS76", "ntsbAAR2101", "ntsbData", "skyS92", "skyTSB", "skyRisk", "skyCAA", "skybrary", "fsf"],
    videos: ["iimcATSB", "iimcVictoria", "iimcVuichard", "brownExplained", "whiteDeep"]
  }
});
