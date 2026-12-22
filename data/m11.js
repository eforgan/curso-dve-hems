COURSE.add({
  id: "m11", n: 11, hours: 8,
  title: "Casos de estudio",
  subtitle: "LQ-FKA en profundidad y otros eventos relevantes, con análisis Bowtie y lecciones",
  objectives: [
    "Reconstruir la secuencia del suceso LQ-FKA y sus factores contribuyentes",
    "Aplicar el método de análisis (Reason, Bowtie, EHEST) a eventos reales",
    "Extraer lecciones operativas transferibles a Modena HEMS",
    "Proponer controles y procedimientos para una operación HEMS equivalente"
  ],
  chapters: [
    {
      title: "LQ-FKA (13/11/2023, Santiago del Estero): análisis completo",
      html: `
<h3>Hechos (boletín JST §4)</h3>
<ul>
<li><strong>Aeronave</strong>: Airbus Helicopters BK117-C2, matrícula LQ-FKA, Dirección Provincial de Aviación Civil (DPAC) de Santiago del Estero. Piloto con más de 1800 h.</li>
<li><strong>Vuelo</strong>: aviación general, traslado de una autoridad provincial. Despegue del Aeropuerto Vicecomodoro Ángel de la Paz Aragonés a las 22:25 h hacia Villa Ojo de Agua. Aproximadamente <strong>50 minutos en VMC</strong>.</li>
<li><strong>Sitio</strong>: cancha de fútbol del Club Atlético Instituto, <strong>suelo de tierra con sectores de pasto parcial</strong>, alambrado perimetral y torres de iluminación.</li>
<li><strong>Aproximación</strong>: rumbo 050°; <strong>un mecánico de la dotación como señalero</strong>; a pedido, se apagaron algunos reflectores para evitar encandilamiento.</li>
<li><strong>Evento</strong>: a 1–2 m de altura, el flujo del rotor levantó gran cantidad de tierra → pérdida súbita de referencias → la tripulación <strong>decidió continuar el descenso</strong>.</li>
<li><strong>Resultado</strong>: contacto con pequeño rebote; daño en la ballesta del esquí izquierdo; <strong>excedencia del momento de mástil del 109,3 %</strong>; inspección por aterrizaje brusco; traslado por tierra; reemplazo de componentes del tren.</li>
</ul>
<h3>Hallazgos de la investigación</h3>
<ul>
<li>Falta de acondicionamiento del terreno (<strong>sin riego previo</strong>).</li>
<li><strong>Omisión</strong> de aspectos relacionados con el brownout en la planificación.</li>
<li><strong>Ausencia de procedimientos específicos</strong> para operaciones nocturnas.</li>
<li><strong>Capacitación limitada</strong> del personal de apoyo y <strong>comunicación radial insuficiente</strong> sobre las condiciones del terreno.</li>
<li>La decisión de continuar el descenso fue considerada <strong>adecuada</strong> por la presencia de obstáculos en la zona.</li>
<li>Acción posterior: <strong>formalización de un procedimiento específico para operaciones nocturnas</strong> de helicópteros de la provincia.</li>
</ul>
<p>Enlace al informe: <a href="https://so.jst.gob.ar/sucesos/2740" target="_blank" rel="noopener">so.jst.gob.ar/sucesos/2740</a></p>
<h3>Análisis Bowtie</h3>
<table>
<tr><th>Capa</th><th>Qué falló o faltó</th></tr>
<tr><td>Amenazas</td><td>Suelo de tierra seco, noche, cancha cercada con obstáculos, luces</td></tr>
<tr><td>Prevención</td><td>Sin riego, sin análisis de brownout, sin procedimiento nocturno, sin técnica sin estacionario definida, apoyo terrestre poco entrenado</td></tr>
<tr><td>Recuperación</td><td>La opción de aborto estaba limitada por obstáculos; no hay indicios de plan de instrumentos o piloto automático</td></tr>
<tr><td>Consecuencia</td><td>Toque con rebote y daño estructural; <em>sin lesionados</em></td></tr>
</table>
${H.key("Lecciones transferibles", "<ol><li>El sitio “conocido” no es sitio “evaluado”.</li><li>Los obstáculos que impiden el aborto convierten la decisión en forzada: <strong>anticipar</strong>.</li><li>Un procedimiento escrito vale más que la memoria individual.</li><li>La capacitación del apoyo terrestre es una barrera de seguridad.</li><li>La mejor señal de cultura de seguridad: el hallazgo derivó en un procedimiento nuevo.</li></ol>")}`
    },
    {
      title: "Otros casos: Cibecue, Big Trout Lake, Zaleski y el S-76B de 2020",
      html: `
<h3>Cibecue, Arizona (junio 2004) — AS350B3 EMS</h3>
<p>Campo de béisbol conocido, brownout previo, briefing a la tripulación médica y elección de un sector con césped. A 3 ft AGL y 10 kt se formó la nube y se perdió toda referencia; el helicóptero tocó fuerte (patín derecho, luego izquierdo), con daños sustanciales y sin heridos. NTSB: falla en mantener un régimen de descenso adecuado y un mal cálculo del enderezamiento, con el brownout como factor contribuyente. <em>Lección: la anticipación no elimina la nube; hay que decidir el plan para cuando ocurra.</em></p>
<h3>Big Trout Lake, Ontario (febrero 1995) — Beechcraft A100 (ala fija)</h3>
<p>Aproximación visual con circling, se voló sobre un lago helado, aparecieron condiciones de whiteout y la aeronave impactó el hielo: 2 tripulantes y 7 pasajeros heridos de gravedad. TSB: la carga de trabajo llevó a pasar por alto la información de altímetros y variómetros; el factor contribuyente fue el whiteout y la decisión de aproximación visual baja con claves mínimas. <em>Lección: el whiteout no es exclusivo del helicóptero; la información instrumental debe alimentar el vuelo.</em></p>
<h3>Zaleski, Ohio — Bell 407 HAA (29/01/2019; NTSB/AAR-20/01)</h3>
<p>Colisión con terreno tras IIMC en una banda de nieve. Temas del NTSB: análisis de riesgo débil del operador y datos meteorológicos inexactos de la herramienta de clima. <em>Lección: las herramientas no son perfectas; el piloto debe interpretar y decidir con margen.</em></p>
<h3>S-76B N72EX (26/01/2020, California)</h3>
<p>Accidente de un Sikorsky S-76B en vuelo VFR sobre terreno con nubes bajas, ampliamente analizado por NTSB y FAA (la FAA lo incluye en su archivo de “lecciones aprendidas” de rotorcraft). El NTSB (AAR-21/01) determinó como causa probable la decisión del piloto de continuar el vuelo VFR hacia IMC, con desorientación espacial y pérdida de control; contribuyeron la presión autoimpuesta, el sesgo de continuación del plan y la supervisión inadecuada del SMS del operador. Murieron los 9 ocupantes. Comentaristas de la industria (Vertical) subrayan el valor de conocer y usar el piloto automático. <em>Ficha completa al final del módulo.</em></p>
<h3>Ejemplo hipotético: HEMS nocturno e IIMC</h3>
<p><em>Escenario ilustrativo, no es un accidente real documentado.</em> Un piloto HEMS encuentra IMC de noche, intenta un viraje de regreso y desciende hasta el terreno por desorientación espacial, pese a haber practicado un ejercicio de IIMC poco antes. <em>Lección: practicar no reemplaza la evitación ni el piloto automático.</em> Casos reales con el mismo patrón: Calabasas (N72EX) y Alaska (N911AA), con ficha al final del módulo.</p>
${H.warn("Sobre la información de casos", "<p>Los resúmenes provienen de las fuentes consultadas (JST, FSF, NTSB, AOPA, AIN) en el momento de escribir el curso y deben consultarse en el informe original antes de citarlos formalmente.</p>")}`
    },
    {
      title: "Taller: análisis de un caso propio",
      html: `
<p>Elegí un incidente o situación vivida (tuya o de un compañero) o un caso de la JST. Completa:</p>
<ol>
<li><strong>Hechos</strong> sin interpretación (línea de tiempo).</li>
<li><strong>Amenazas</strong> presentes (al menos 3).</li>
<li><strong>Barreras</strong> que fallaron y las que funcionaron.</li>
<li><strong>Decisiones clave</strong> y su alternativa.</li>
<li><strong>Factores humanos</strong> (carga, fatiga, presión, comunicación).</li>
<li><strong>Controles propuestos</strong> (procedimiento, entrenamiento, equipamiento, coordinación).</li>
<li><strong>Indicadores</strong> para verificar que el control funciona.</li>
</ol>
<h3>Plantilla de línea de tiempo</h3>
<table>
<tr><th>Hora</th><th>Fase</th><th>Hecho</th><th>Decisión</th><th>Alternativa</th></tr>
<tr><td></td><td>Planificación</td><td></td><td></td><td></td></tr>
<tr><td></td><td>Reconocimiento</td><td></td><td></td><td></td></tr>
<tr><td></td><td>Aproximación final</td><td></td><td></td><td></td></tr>
<tr><td></td><td>Evento</td><td></td><td></td><td></td></tr>
<tr><td></td><td>Post-evento</td><td></td><td></td><td></td></tr>
</table>
<p>Compartir el análisis en el foro del curso o con tu supervisor SMS.</p>`
    }
  ],
  quiz: [
    { q: "¿Qué excedencia de momento de mástil registró LQ-FKA?", o: ["85 %", "150 %", "109,3 %", "100 %, en el límite"], a: 2, why: "El indicador registró un 109,3 % de momento de mástil, lo que exigió inspeccionar la aeronave." },
    { q: "En LQ-FKA, la decisión de continuar el descenso fue considerada:", o: ["Inadecuada, porque debía abortar al entrar en la nube", "Adecuada en función de los obstáculos", "Contraria al procedimiento escrito del operador", "Irrelevante para el resultado"], a: 1, why: "Con obstáculos alrededor, abortar dentro de la nube era más riesgoso que continuar el descenso." },
    { q: "Una deficiencia de planificación de LQ-FKA fue:", o: ["Falta de acondicionamiento del terreno (riego previo)", "Elección de un sitio demasiado pequeño para la aeronave", "Despacho sin chequeo meteorológico del destino", "Error en el cálculo de peso y balance antes de salir"], a: 0, why: "El sitio no se regó antes del aterrizaje, una medida de preparación que el boletín recomienda." },
    { q: "La medida posterior tras LQ-FKA fue:", o: ["Prohibir los vuelos nocturnos sanitarios en toda la provincia", "Reemplazar la aeronave por otra de mayor porte y potencia", "Formalizar un procedimiento nocturno específico para helicópteros de la provincia", "Exigir dos pilotos en todos los vuelos sanitarios de la provincia"], a: 2, why: "La lección se convirtió en un control organizacional: un procedimiento nocturno específico." },
    { q: "En Cibecue (2004), el brownout se inició aproximadamente a:", o: ["3 ft AGL y 10 kt", "20 ft AGL y 30 kt", "50 ft AGL y en estacionario", "10 ft AGL y 0 kt"], a: 0, why: "El brownout se formó a muy baja altura y velocidad, justo antes del toque, pese a la planificación." },
    { q: "El caso Big Trout Lake muestra que el whiteout:", o: ["También afecta a aviones", "Solo afecta a helicópteros en estacionario", "Solo ocurre de noche", "Solo ocurre con nieve que cae"], a: 0, why: "El whiteout por nieve levantada afecta también a aviones en despegue o aterrizaje." },
    { q: "El taller de análisis recomienda comenzar por:", o: ["Hechos sin interpretación, en línea de tiempo", "Identificar al responsable del error", "Las conclusiones del informe oficial", "Las recomendaciones de seguridad"], a: 0, why: "Primero los hechos ordenados en el tiempo; la interpretación viene después, para no forzar los datos a una conclusión." }
  ]
});
