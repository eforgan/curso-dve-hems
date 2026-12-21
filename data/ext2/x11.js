AMPLIAR("m11", {
  chapters: [
    {
      title: "Ampliación: caso Alaska (2009) y ejercicio de barreras comparado",
      html: `
<p>Este capítulo suma un caso de entorno visual degradado en una misión de seguridad pública —el más parecido, por tipo de operación, a una misión HEMS— y cierra el módulo con un ejercicio que compara qué barrera habría cortado cada cadena de eventos.</p>
<h3>Caso: AS350 B3 del Departamento de Seguridad Pública de Alaska (marzo de 2009)</h3>
<p>En la noche del 30 de marzo de 2009, un helicóptero AS350 B3 del Departamento de Seguridad Pública de Alaska que participaba en una búsqueda y rescate cerca de Talkeetna impactó contra el terreno; murieron sus tres ocupantes. El NTSB, que lo investigó y publicó una animación del vuelo (ver videos de este módulo), atribuyó el accidente a la decisión del piloto de continuar el vuelo visual en condiciones meteorológicas que empeoraban —noche, nieve y nubes bajas—, con la consiguiente desorientación espacial y pérdida de control. La investigación también puso en discusión la cultura de seguridad y la gestión del riesgo en las operaciones aéreas de seguridad pública. <em>Los detalles de este resumen deben contrastarse con el informe original del NTSB antes de usarlos en una clase.</em></p>
<h3>Aplicación del método del módulo</h3>
<table>
<tr><th>Paso del método</th><th>Aplicación al caso Alaska</th><th>Paralelo HEMS</th></tr>
<tr><td>Contexto y presión</td><td>Misión de rescate de una persona en riesgo, de noche</td><td>Paciente crítico: presión de misión legítima</td></tr>
<tr><td>Amenaza</td><td>Meteorología que empeora: nieve, techo bajo, noche</td><td>Polvo, niebla, nieve o noche sin luna</td></tr>
<tr><td>Barreras de prevención que fallaron</td><td>Decisión de continuar, ausencia de un proceso formal de evaluación de riesgo antes y durante el vuelo</td><td>FRAT, mínimos de operador, decisión compartida con el centro de coordinación</td></tr>
<tr><td>Evento central</td><td>Pérdida de referencias visuales (IIMC/whiteout)</td><td>Brownout o IIMC</td></tr>
<tr><td>Barreras de recuperación</td><td>Vuelo por instrumentos, piloto automático, entrenamiento reciente</td><td>Procedimiento IIMC, ADI, piloto automático, callouts</td></tr>
<tr><td>Consecuencia</td><td>Impacto contra el terreno, tres víctimas</td><td>CFIT, vuelco o aterrizaje brusco</td></tr>
</table>
<h3>Ejercicio comparado: ¿qué barrera habría cortado la cadena?</h3>
${H.key("Cuadro de barreras (para discutir en grupo)", `<table>
<tr><th>Caso</th><th>Barrera más temprana disponible</th><th>Barrera de recuperación disponible</th><th>Lección transferible</th></tr>
<tr><td>LQ-FKA (2023)</td><td>Riego previo y procedimiento nocturno (JST §4)</td><td>Decisión de continuar el descenso nivelado; inspección por aterrizaje brusco</td><td>Preparar el sitio y el equipo de tierra</td></tr>
<tr><td>S-76B Calabasas (2020)</td><td>No continuar VFR hacia nubes conocidas; evaluación de riesgo sin presión autoimpuesta (NTSB/AAR-21/01)</td><td>Ascenso por instrumentos con actitud fija</td><td>La presión propia también es presión</td></tr>
<tr><td>Alaska (2009)</td><td>Proceso formal de evaluación de riesgo y mínimos de operación nocturna</td><td>Vuelo por instrumentos y recuperación de IIMC</td><td>La misión de rescate no cambia la meteorología</td></tr>
</table>`)}
<p>Observe que en los tres casos la barrera más eficaz estaba <strong>a la izquierda del Bowtie</strong>, antes del evento central, y dependía de una decisión tomada en tierra o al inicio del vuelo. Las barreras de recuperación existían, pero exigían segundos y destrezas que, en la oscuridad o dentro de la nube, se agotan rápido. Es la misma conclusión que propone el boletín de la JST cuando pide considerar los factores externos “en la etapa de planificación y evaluación de riesgos previos al vuelo” (JST, 2026, §3).</p>
<h3>Preguntas para el debriefing del taller</h3>
<ol>
<li>¿En qué punto de cada caso un tripulante distinto del piloto podría haber detenido la secuencia? ¿Con qué palabra?</li>
<li>¿Qué indicador del SMS de Modena HEMS (módulo 12) habría mostrado, semanas antes, que el riesgo estaba creciendo?</li>
<li>Si tuviera que escribir una sola regla para el Manual de Operaciones a partir de estos tres casos, ¿cuál sería?</li>
</ol>`
    }
  ],
  quiz: [
    { q: "En los casos LQ-FKA, Calabasas y Alaska, la barrera más eficaz se ubicaba:", o: ["Después del impacto, en la respuesta de emergencia", "En el mantenimiento y la aeronavegabilidad", "En las comunicaciones con el control de tránsito", "Antes del evento central, en la planificación y la decisión"], a: 3, why: "En los tres casos la oportunidad más eficaz estaba en la planificación y en la decisión de continuar." },
    { q: "El accidente del AS350 B3 de Alaska (2009) se relaciona sobre todo con:", o: ["Una falla del rotor de cola durante el crucero", "Continuar el vuelo visual en meteorología que empeoraba, de noche", "Un error de carga de combustible antes de salir", "Una colisión en vuelo con otra aeronave de noche"], a: 1, why: "El piloto continuó el vuelo visual de noche con una meteorología que empeoraba." }
  ],
  refs: ["NTSB. Informe y animación del accidente del AS350 B3 N911AA del Departamento de Seguridad Pública de Alaska, Talkeetna, 30/03/2009 (consultar el informe original).", "JST (2026). Boletín DVE, §3 y §4.", "NTSB/AAR-21/01."],
  links: ["ntsb", "fsfSD"],
  videos: ["ntsbAlaska", "iimcOthers"]
});
