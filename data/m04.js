COURSE.add({
  id: "m04", n: 4, hours: 8,
  title: "Gestión del riesgo y decisión de ir / no ir",
  subtitle: "Lista EHEST de factores, Bowtie BARS, análisis previo al vuelo y presión de misión",
  objectives: [
    "Aplicar la lista de 19 factores de riesgo del EHEST a una misión HEMS",
    "Construir un Bowtie de DVE con amenazas, barreras de prevención y de recuperación",
    "Diseñar y usar una planilla de análisis de riesgo previo al vuelo (tipo 14 CFR 135.617)",
    "Reconocer y neutralizar la presión de misión; decidir aterrizaje precautorio o cancelación"
  ],
  chapters: [
    {
      title: "La lista de riesgos de EHEST HE1",
      html: `
<p>La hoja de entrenamiento <strong>EHEST HE1</strong> propone listar los factores de riesgo antes del despegue y en vuelo; a más “casilleros marcados”, mayor el riesgo:</p>
<h3>Antes del despegue (1–12)</h3>
<ol>
<li>Aeronave certificada solo para VFR/VMC.</li>
<li>Piloto no entrenado/actualizado en vuelo instrumental.</li>
<li>Piloto no entrenado en recuperación de actitudes inusuales.</li>
<li>Navegación por mapa y referencia visual (quizá GPS de respaldo).</li>
<li>Vuelo planeado a altura a la cual la superficie no se define claramente.</li>
<li>Tramo sobre zona rural despoblada o extensa y sin rasgos (agua, nieve).</li>
<li>Vuelo nocturno o con “penumbra” atmosférica.</li>
<li>Noche sin luna, o estrellas/luna cubiertas.</li>
<li>Capas significativas de nubes bajas en ruta (4/8–8/8).</li>
<li>Visibilidad limitada en ruta, cercana al mínimo requerido.</li>
<li>Probable niebla, bruma, neblina.</li>
<li>Probable precipitación.</li>
</ol>
<h3>En vuelo (13–19)</h3>
<ol start="13">
<li>Baja luz ambiente.</li>
<li>Sin horizonte visual o apenas definido.</li>
<li>Pocas o ninguna clave visual del plano del suelo.</li>
<li>Cambios de velocidad y altura no perceptibles solo por referencia visual.</li>
<li>Bajar no mejora la percepción del horizonte ni del suelo.</li>
<li>Vista obstruida por precipitación o empañamiento.</li>
<li>Techo de nubes descendente, con descenso involuntario para conservar claves visuales.</li>
</ol>
${H.danger("Cómo interpretar la lista (EHEST)", "<ul><li>Marcar 1–4 con buenas condiciones VMC: riesgo normal aceptable.</li><li>Marcar <strong>1–9</strong>: la experiencia indica que <strong>no debería realizarse el vuelo</strong>.</li><li>Los factores 7–12 hacen “extremadamente improbable” que el piloto controle la actitud por referencias visuales solamente.</li><li>Los factores 13–19 en vuelo implican <strong>extrema precaución (maniobras suaves) y considerar seriamente terminar el vuelo con un aterrizaje precautorio controlado</strong>.</li></ul>")}
<h3>Tres escenarios de accidente que EHEST identifica en DVE</h3>
<ul>
<li><strong>A</strong> — pérdida de control al maniobrar para evitar una región de visibilidad deteriorada (retroceder, subir sobre ella, descender por debajo).</li>
<li><strong>B</strong> — desorientación o pérdida de control al pasar a vuelo por instrumentos tras un IMC inadvertido.</li>
<li><strong>C</strong> — pérdida de conciencia situacional con CFIT (terreno/agua/obstáculos) o colisión en vuelo.</li>
</ul>`
    },
    {
      title: "Análisis de riesgo previo al vuelo (FRAT) y requisitos regulatorios",
      html: `
<p>El <strong>14 CFR 135.617</strong> (FAA) obliga a los operadores HAA a contar con un <strong>análisis de riesgo previo al vuelo</strong> aprobado y documentado en el manual de operaciones, con una <strong>planilla</strong> que cubra, como mínimo: consideraciones del vuelo (obstáculos y terreno de la ruta, condiciones del sitio de aterrizaje, combustible), <strong>factores humanos</strong> (fatiga, eventos de vida, estresores), <strong>meteorología</strong> (salida, ruta, destino, pronóstico), un procedimiento para saber si <em>otro operador rechazó</em> el pedido, y <strong>estrategias de mitigación</strong> con aprobación de la gerencia cuando el riesgo supera un nivel predeterminado. El piloto completa y firma la planilla antes del primer tramo; se conserva 90 días. Es una práctica extendida que EASA y operadores locales adoptan aunque no esté exigida igual por la norma local.</p>
<h3>Planilla de ejemplo para DVE (modelo didáctico, adaptar al MO)</h3>
<table>
<tr><th>Categoría</th><th>Ítem</th><th>Puntos</th></tr>
<tr><td>Sitio</td><td>Suelo suelto/seco/polvo (+2) · nieve fresca (+2) · cesped/asfalto (0) · sin tratar (+1) · sin riego previo en suelo seco (+1)</td><td></td></tr>
<tr><td>Sitio</td><td>Pendiente cercana al límite RFM (+2) · obstáculos que impiden ida al aire (+2) · dimensiones justas (+2)</td><td></td></tr>
<tr><td>Meteo</td><td>Humedad baja y viento calmo (+2) · viento cruzado fuerte (+1) · techo/visibilidad cerca de mínimos (+3)</td><td></td></tr>
<tr><td>Luz</td><td>Noche sin luna (+2) · NVG sin entrenamiento reciente (+2) · luces del sitio que encandilan (+1)</td><td></td></tr>
<tr><td>Aeronave</td><td>Peso cercano al máximo o potencia disponible escasa (+2) · sin piloto automático utilizable (+1) · rotor de gran diámetro/disco cargado (+1)</td><td></td></tr>
<tr><td>Tripulación</td><td>Último entrenamiento DVE &gt; 6 meses (+2) · fatiga/guardia larga (+2) · tripulación sin crew-brief (+1) · piloto único sin copiloto (+1)</td><td></td></tr>
<tr><td>Misión</td><td>Paciente crítico/presión de tiempo (+1) · rechazo previo por otro operador (+2) · no hay alternativa de sitio (+1)</td><td></td></tr>
</table>
<table>
<tr><th>Total</th><th>Nivel</th><th>Acción</th></tr>
<tr><td>0–5</td><td>Verde</td><td>Proceder con briefing estándar</td></tr>
<tr><td>6–10</td><td>Amarillo</td><td>Mitigar (preparar sitio, copiloto/ATO de vigilancia, plan de ida al aire definido)</td></tr>
<tr><td>11–15</td><td>Naranja</td><td>Aprobación del jefe de operaciones; considerar sitio alternativo</td></tr>
<tr><td>&gt; 15</td><td>Rojo</td><td>No realizar sin cambio sustancial de condiciones</td></tr>
</table>
${H.info("Nota", "<p>Los puntajes de la tabla son ilustrativos y <strong>no provienen de ninguna norma</strong>. El operador debe calibrarlos con sus datos y hacer que el modelo sea aprobado por su sistema de gestión (SMS).</p>")}`
    },
    {
      title: "Bowtie de DVE y modelo del queso suizo",
      html: `
<p>El enfoque BARS/Bowtie ordena el pensamiento: <em>amenazas → barreras de prevención → evento crítico → barreras de recuperación → consecuencias</em>.</p>
<table>
<tr><th>Elemento</th><th>Contenido para DVE en HEMS</th></tr>
<tr><td><strong>Evento crítico (top event)</strong></td><td>Pérdida de referencias visuales a baja altura/velocidad</td></tr>
<tr><td><strong>Amenazas</strong></td><td>Suelo suelto; viento calmo; nieve fresca; noche; sitio sin tratar; luces mal gestionadas; sitio estrecho con obstáculos; presión de misión; falta de práctica; mala comunicación con tierra</td></tr>
<tr><td><strong>Barreras de prevención</strong></td><td>Planificación (FRAT); reconocimiento alto/bajo; preparación del terreno; selección de técnica (corrida/toque/estacionario alto); sitio alternativo; briefing de cabina; entrenamiento; limitación de estacionario; potencia suficiente</td></tr>
<tr><td><strong>Barreras de recuperación</strong></td><td>Aborto programado con altura de decisión; transición inmediata a instrumentos; delegar al piloto automático; callouts de cabina; copiloto listo para tomar mandos; plan de ida al aire sin obstáculos</td></tr>
<tr><td><strong>Consecuencias</strong></td><td>Toque brusco; vuelco; colisión con obstáculo; CFIT; lesiones al paciente/tripulación; pérdida de la aeronave</td></tr>
<tr><td><strong>Factores de degradación de barreras</strong></td><td>Fatiga, exceso de confianza, falta de entrenamiento, presión por cumplir la misión, procedimientos inexistentes (como en LQ-FKA)</td></tr>
</table>
<h3>Reason: queso suizo en LQ-FKA</h3>
<p>Cada agujero alineado fue una barrera ausente: sin riego previo, sin análisis de brownout, sin procedimiento nocturno específico, apoyo terrestre poco capacitado, comunicación radial insuficiente, y una decisión de continuar “adecuada por obstáculos” cuando ya no quedaban opciones. Luego del suceso se formalizó un procedimiento provincial para operaciones nocturnas: <strong>cierre del ciclo de aprendizaje</strong> (cultura justa y SMS).</p>`
    },
    {
      title: "Presión de misión, decisión y aterrizaje precautorio",
      html: `
<h3>El sesgo de continuidad</h3>
<p>Varios informes NTSB de HAA muestran el mismo patrón: <em>la misión probablemente motivó al piloto a partir en IMC aunque existían alternativas mucho menos riesgosas, como cancelar</em>. En HEMS la urgencia clínica crea un incentivo para continuar. La respuesta es <strong>estructural</strong>, no individual.</p>
<ul>
<li><strong>Control de operaciones</strong> y/o central médica con autoridad para cancelar; sin represalias por declinar.</li>
<li><strong>Segunda opinión</strong> en cualquier ítem naranja.</li>
<li><strong>Criterios previos acordados</strong>, no decididos en el aire.</li>
<li><strong>Preguntar siempre</strong>: “si el paciente no existiera, ¿haría esta aproximación?”.</li>
</ul>
<h3>Reglas de decisión (guía didáctica)</h3>
<ol>
<li>Si falta una barrera crítica (potencia, sitio, referencia), <strong>mitigar o cambiar de sitio</strong>.</li>
<li>Si el sitio se ve peor que lo informado, <strong>orbitar y volver a evaluar</strong> en altura; no “probar” bajando.</li>
<li>Aterrizar de forma precautoria en un lugar seguro es una <strong>decisión profesional</strong>, no un fracaso (EHEST 13–19).</li>
<li>No maniobrar para “rodear” un DVE a baja altura (escenario A de EHEST): si hay que evitar, hacerlo con anticipación.</li>
<li>Declarar la emergencia o solicitar apoyo cuando se pierde conciencia situacional.</li>
</ol>
<h3>Ejercicio de campo</h3>
<p>Sobre un caso (por ejemplo, un campo de fútbol de tierra, noche, sin luna, 38 °C, sin viento, 2 bomberos de apoyo) completá la planilla del capítulo 4.2 y escribí tu decisión y sus mitigaciones. Compará con la de un colega.</p>`
    }
  ],
  quiz: [
    { q: "Según EHEST HE1, si se marcan los factores 1 a 9 de la lista previa al vuelo:", o: ["El riesgo es aceptable si el piloto tiene más de 1000 h", "La experiencia indica que el vuelo no debería emprenderse", "Se debe volar con un segundo piloto", "Se debe consultar al médico antes de salir"], a: 1, why: "EHEST HE1 agrupa los factores 1 a 9 como condiciones en las que, según la experiencia, no conviene salir; no se compensan con más precaución." },
    { q: "El escenario A de accidente en DVE de EHEST se refiere a:", o: ["Pérdida de control al pasar a instrumentos tras un IMC inadvertido", "Pérdida de control al maniobrar para evitar una región de visibilidad deteriorada", "Impacto contra el terreno en vuelo controlado durante la aproximación", "Vuelco dinámico durante el toque en una zona no preparada"], a: 1, why: "EHEST HE1: escenario A, pérdida de control maniobrando para evitar la mala visibilidad; escenario B, pérdida de control tras entrar en IMC." },
    { q: "La norma 14 CFR 135.617 exige que la planilla de riesgo previa al vuelo se conserve:", o: ["30 días", "1 año", "90 días", "Hasta el próximo chequeo del piloto"], a: 2, why: "14 CFR 135.617 exige que la planilla de riesgo previa al vuelo se conserve al menos 90 días." },
    { q: "¿Cuál es el evento crítico (top event) del Bowtie de DVE propuesto?", o: ["Pérdida de referencias visuales a baja altura y velocidad", "Contacto con el suelo con deriva lateral", "Entrada en la nube de polvo durante la aproximación", "Decisión de aceptar la misión con meteorología marginal"], a: 0, why: "El evento central es la pérdida de referencias: a la izquierda quedan las amenazas que llevan a él y a la derecha las consecuencias (vuelco, impacto)." },
    { q: "Una decisión estructural contra la presión de misión es:", o: ["Que el piloto decida solo, confiando en su experiencia", "Premiar a las tripulaciones que completan más misiones", "Control de operaciones con autoridad para cancelar y sin represalias", "Informar al piloto el estado del paciente antes de decidir"], a: 2, why: "La presión de misión no se resuelve con fuerza de voluntad: hace falta una estructura que pueda decir que no y que proteja a quien lo dice." },
    { q: "Si al arribar el sitio se ve peor que lo informado, la acción preferible es:", o: ["Hacer una pasada baja y lenta para ver mejor el suelo", "Continuar la aproximación y abortar solo si se pierde la visual", "Aterrizar lo antes posible para minimizar el tiempo en la nube", "Orbitar, reevaluar en altura y mitigar o cambiar de sitio"], a: 3, why: "Si el sitio no es lo esperado, la decisión se toma en altura y con tiempo, no dentro de la nube." },
    { q: "Los factores 13–19 de EHEST (en vuelo) implican:", o: ["Extrema precaución, maniobras suaves y considerar un aterrizaje precautorio controlado", "Continuar la misión, porque esos factores solo afectan al planeamiento", "Volar más bajo para no perder las referencias del suelo", "Aumentar la velocidad para salir rápido de la zona"], a: 0, why: "Los factores en vuelo indican que la situación se deteriora: maniobras suaves y un aterrizaje precautorio son preferibles a seguir." }
  ]
});
