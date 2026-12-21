COURSE.add({
  id: "m09", n: 9, hours: 8,
  title: "Entrada inadvertida en IMC (IIMC): evitación y recuperación",
  subtitle: "Estadística, decisiones, técnicas de recuperación y entrenamiento",
  objectives: [
    "Reconocer los precursores de un IIMC y las decisiones que lo evitan",
    "Comparar técnicas de recuperación (autopiloto, giro de 180°, ascenso, descenso) con sus pros y contras",
    "Ejecutar un procedimiento genérico de IIMC y adaptarlo al RFM/MO",
    "Planificar entrenamiento específico, con simulador y vuelo real"
  ],
  chapters: [
    {
      title: "Por qué el IIMC es el DVE más letal",
      html: `
<div class="kpi">
<div><b>56 s</b><span>promedio entre IIMC y accidente (HAI/USHST vía AIN)</span></div>
<div><b>45 s – 2,5 min</b><span>rango de tiempo hasta el impacto (AOPA 2017)</span></div>
<div><b>248</b><span>accidentes por IIMC o CFIT evitando clima, 2001–2013</span></div>
<div><b>~50 %</b><span>de esos pilotos tenían habilitación instrumental</span></div>
</div>
<p>La <strong>pérdida de control</strong> causa más muertes en helicópteros que cualquier otra causa (white paper HAI/GAMA/AHS/AEA, citado por AOPA). Los helicópteros operan con frecuencia <strong>a 200–500 ft AGL</strong>, con visibilidades inferiores a las del ala fija, a menudo de noche y sobre terreno inhóspito —especialmente los vuelos de primera respuesta—. En esa franja, el IIMC deja “poco margen de error”.</p>
<p>En HEMS aparecen patrones reiterados en informes NTSB: <strong>presión de misión</strong>, <strong>análisis de riesgo débil</strong>, <strong>datos meteorológicos incompletos</strong>, <strong>desorientación espacial</strong> y <strong>sobrecarga de tareas</strong> (en una aproximación frustrada, por ejemplo). En un caso de 2014 (AS350, noche) el piloto había practicado un ejercicio de IIMC poco antes y aun así giró y descendió al terreno.</p>
${H.key("Dos escuelas", "<p><strong>Evitación</strong>: el mejor control es no entrar (planificación, decisión temprana, aterrizaje precautorio). <strong>Recuperación</strong>: el piloto debe estar entrenado para salir. Los expertos del seminario HAI 2021 destacan que la evitación pesa más; pero ninguna organización seria renuncia a la recuperación.</p>")}`
    },
    {
      title: "Evitación: decisiones tempranas",
      html: `
<ul>
<li><strong>Gatillos de decisión</strong>: techo descendiendo, visibilidad cercana al mínimo, pérdida de contraste, necesidad de bajar para mantener visual (EHEST 17, 19).</li>
<li><strong>Acción temprana</strong>: dar la vuelta (<em>turn back</em>) <em>antes</em> de la situación; aterrizar precautoriamente donde se pueda; solicitar apoyo ATC.</li>
<li><strong>No “scud running”</strong>: seguir debajo de la capa baja reduce margen de altura y de maniobra.</li>
<li>Consultar pronóstico y datos reales (radar, imágenes, cámaras, reportes de pilotos). En el accidente de Zaleski (Bell 407, NTSB 2020), los datos del radar Doppler terminal usados por la herramienta de clima fueron inexactos y el análisis de riesgo del operador fue débil.</li>
<li><strong>Disponibilidad de ruta IFR</strong>: MSA, aeródromos alternativos, puntos de descenso de emergencia (emergency letdown points).</li>
<li><strong>Cultura</strong>: que declinar o cancelar sea una conducta premiada.</li>
</ul>
<h3>Escenarios EHEST de riesgo (recordatorio)</h3>
<p>A: pérdida de control al evitar el DVE (retroceder, subir, descender). B: pérdida de control al transferir a instrumentos. C: CFIT/colisión. El segundo escenario es exactamente el IIMC.</p>`
    },
    {
      title: "Recuperación: técnicas y debate",
      html: `
<p>EHEST HE1 (1.6): si se pierden las referencias, el piloto debe <strong>transferir inmediatamente la atención a los instrumentos</strong> y establecer un perfil de vuelo seguro; una rápida evaluación de riesgo (meteorología, terreno, límites de la aeronave, combustible y capacidad del piloto) determina si conviene <strong>virar de vuelta, descender o ascender</strong> hasta una altitud segura, o una combinación.</p>
<table>
<tr><th>Técnica</th><th>Cómo</th><th>Pros</th><th>Contras</th></tr>
<tr><td><strong>Piloto automático</strong></td><td>Engranar rumbo+actitud(+altitud); si es posible, ascenso</td><td>Estabiliza rápido; reduce carga</td><td>No siempre disponible en la flota; requiere haberlo practicado</td></tr>
<tr><td><strong>Ascenso por instrumentos</strong></td><td>Potencia, actitud nivelada, ascender a MSA con rumbo constante</td><td>Gana separación del terreno</td><td>Altitud/hielo; coordinación con ATC; capacidad de la aeronave</td></tr>
<tr><td><strong>Giro de 180° / vuelta atrás</strong></td><td>Giro a régimen 1 o con alabeo moderado para volver a la VMC</td><td>Regresa a donde había visual</td><td>Desorientación en el giro; baja altura; obstáculos</td></tr>
<tr><td><strong>Descenso de emergencia</strong></td><td>Hacia punto predefinido (campo abierto) con instrumentos</td><td>Puede terminar en tierra controlada</td><td>Exige precisión y práctica; riesgo a baja altura</td></tr>
<tr><td><strong>“Quick turnaround”</strong></td><td>Giro rápido en el lugar (AOPA): cabeceo ~20° arriba hasta frenar, nariz abajo, sin pedal para frenar la guiñada; el torque gira la nave ~180°</td><td>Reversión veloz en espacio estrecho</td><td>Difícil por instrumentos; exige potencia de estacionario para no asentar</td></tr>
</table>
${H.warn("Debate profesional", "<p>El jefe de seguridad de Robinson, citado por AIN, señaló que las estrategias de recuperación (giro de 180°, ascenso, autorrotación) <em>también tienen fallas</em>. EASA recuerda que el tipo de recuperación depende de <strong>la aeronave, la automatización, el terreno y el entrenamiento del piloto</strong>. El operador debe definir un procedimiento propio y practicarlo.</p>")}
<h3>Procedimiento genérico (plantilla didáctica para adaptar)</h3>
<ol>
<li><strong>Instrumentos</strong>: “Instrumentos”; mirar el ADI.</li>
<li><strong>Actitud</strong>: nivelar; cíclico suave.</li>
<li><strong>Potencia</strong>: colectivo para mantener altura o ascender; verificar torque y temperatura.</li>
<li><strong>Rumbo</strong>: mantener rumbo o girar con régimen estándar según plan.</li>
<li><strong>Piloto automático</strong>: engranar.</li>
<li><strong>Comunicar</strong>: ATC/central (“Mayday/Pan-Pan IIMC”).</li>
<li><strong>Decidir</strong>: ascenso a MSA, salida o precautorio.</li>
</ol>`
    },
    {
      title: "Actitudes inusuales y entrenamiento",
      html: `
<h3>Actitudes inusuales</h3>
<p>La hoja EHEST señala que la competencia instrumental “puede deteriorarse rápidamente”. Los pilotos deben practicar recuperación de <strong>actitudes inusuales</strong> con y sin AFCS:</p>
<ul>
<li><strong>Nariz baja con velocidad alta</strong>: reducir potencia si es necesario, <strong>nivelar alas</strong>, luego recuperar cabeceo con cíclico suave.</li>
<li><strong>Nariz alta con baja velocidad</strong>: cíclico adelante, mantener potencia, evitar asiento con potencia.</li>
<li><strong>Alabeo alto</strong>: nivelar alas antes de tirar.</li>
</ul>
<h3>Cómo entrenar</h3>
<ul>
<li>Programas como el de <strong>FX-LLC</strong> (Chuck Aaron / Kevin Bredenbeck) usan un helicóptero BO-105 y una <em>cortina negra</em> que bloquea la vista unos segundos mientras el instructor induce una actitud inusual; 2–3 días: 5 h de teoría, 3,5 h de vuelo, 4 h de briefing (AOPA).</li>
<li>La instrucción en <strong>simulador</strong> fue percibida como menos eficaz por algunos (mareos), pero sigue siendo clave para procedimientos, uso del AFCS y toma de decisión.</li>
<li>Los capuchones (hoods) no son prácticos en el helicóptero por la burbuja de vidrio; usar <strong>lentes de ocultamiento (foggles)</strong> o cortinas según el caso.</li>
<li>Airbus Helicopters, Bell y organizaciones como HAI y USHST ofrecen cursos de evitación y recuperación; los operadores aseguradores a veces reconocen el entrenamiento.</li>
</ul>
${H.info("Recomendación del curso", "<p>Incluir en el programa recurrente <strong>dos ejercicios anuales</strong> de IIMC en simulador y <strong>uno en vuelo</strong> con piloto de seguridad, con el AFCS conectado y desconectado, y un <strong>debriefing</strong> con registro de parámetros.</p>")}`
    }
  ],
  quiz: [
    { q: "El tiempo promedio citado entre IIMC y accidente es:", o: ["5 min", "15 s", "3 min", "56 s"], a: 3, why: "Cifra de HAI/USHST citada en AIN (2021); AOPA da un rango de 45 s a 2,5 min." },
    { q: "Según EHEST HE1, al perder referencias visuales el piloto debe:", o: ["Transferir inmediatamente la atención a instrumentos y establecer un perfil seguro", "Seguir buscando referencias afuera hasta recuperarlas y entonces corregir", "Descender con cuidado para recuperar la visual del terreno y continuar", "Girar 180° de inmediato mirando afuera para volver a zona visual"], a: 0, why: "Buscar referencias afuera mientras se pierde el control es lo que lleva al accidente: primero instrumentos y un perfil de ascenso seguro." },
    { q: "El escenario B de EHEST se refiere a:", o: ["Pérdida de control al maniobrar para evitar la mala visibilidad", "Vuelco dinámico durante el aterrizaje en brownout", "Pérdida de control al pasar a instrumentos tras un IMC inadvertido", "Impacto con obstáculos durante una pasada baja"], a: 2, why: "Escenario B de EHEST HE1: el piloto entra en IMC y pierde el control en la transición a instrumentos." },
    { q: "Un patrón recurrente de informes NTSB de HAA con IIMC es:", o: ["Falla de los instrumentos de vuelo", "Falta de habilitación instrumental del operador", "Errores del control de tránsito aéreo", "Presión de misión y análisis de riesgo débil"], a: 3, why: "Los informes NTSB repiten la presión por completar la misión y evaluaciones de riesgo que no frenaron el vuelo." },
    { q: "Respecto de los capuchones para IFR en helicópteros, AOPA señala que:", o: ["No son prácticos por la burbuja de vidrio", "Son la mejor forma de simular IMC", "Son obligatorios en todo entrenamiento instrumental", "Solo sirven de noche"], a: 0, why: "En un helicóptero con mucha superficie vidriada el capuchón no bloquea bien la visión periférica." },
    { q: "¿Cuál de estas es una técnica de recuperación mencionada?", o: ["Descender hasta recuperar referencias visuales", "Girar 180° con alabeo pronunciado", "Engranar el piloto automático y ascender", "Reducir la velocidad a estacionario dentro de la nube"], a: 2, why: "El piloto automático reduce la carga de trabajo y estabiliza la actitud mientras se asciende a una altura segura." },
    { q: "La mejor defensa contra IIMC según USHST y expertos HAI es:", o: ["La recuperación entrenada en simulador", "La habilitación instrumental de todos los pilotos", "El piloto automático de cuatro ejes", "La evitación: planificación y decisión temprana"], a: 3, why: "La recuperación es la última barrera; la más eficaz es no entrar, gracias a la planificación y a decidir a tiempo." }
  ]
});
