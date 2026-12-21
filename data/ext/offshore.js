// Ampliación offshore (dic. 2026): operaciones a plataformas desde la Base Magallanes (Cabo Vírgenes, Santa Cruz)
// y en el Estrecho de Magallanes, y cómo las afectan los entornos visuales degradados.
// Archivo autónomo: agrega enlaces y videos al catálogo y un capítulo «Offshore» con preguntas en cada módulo (M0–M13).
// Se apoya en data/ext/bars.js (controles BARS OHO) sin repetirlo. Cargar después de data/ext2/ (usa AMPLIAR).
// Lo que no tiene fuente pública verificable sobre la operación local va marcado «Dato a confirmar».
(function () {
  Object.assign(L, {
    modenaWeb: ["Modena Air Service — sitio oficial", "https://www.modenaair.com/", "Servicios (incluye transporte a plataformas de gas y petróleo desde el continente), bases (Base Magallanes, Cabo Vírgenes, Santa Cruz) y flota."],
    mpMagallanes: ["Mining Press (01/02/2016) — Gas chileno: cómo trabaja Magallanes, de ENAP Sipetrol", "https://miningpress.com/293391/gas-chileno-como-trabaja-magallanes-de-enap-sipetrol", "Cinco plataformas en la boca atlántica del Estrecho, ductos submarinos a la Batería de Recepción Magallanes junto a Cabo Vírgenes; producción desde 1994."],
    enerAM2: ["EnerNews (09/09/2010) — Se incendió plataforma de ENAP Sipetrol en el Estrecho de Magallanes", "https://enernews.com/nota/222911/se-incendio-plataforma-de-enap-sipetrol-en-el-estrecho-de-magallanes", "Incendio en el módulo habitacional de la AM-2, a 14,8 km al SE de Cabo Vírgenes; evacuación por cápsula y buque de apoyo."],
    econoPIAM: ["EconoJournal (04/2018) — ENAP e YPF inauguraron proyecto offshore de gas en el sur argentino", "https://econojournal.com.ar/2018/04/enap-e-ypf-inauguraron-proyecto-offshore-de-gas-en-el-sur-argentino/", "Proyecto Incremental Área Magallanes: ducto de 18 km entre la costa de Faro Vírgenes y la plataforma AM-2; «dificultades climáticas y logísticas extremas»."],
    iproENAP: ["iProfesional (17/06/2025) — Por qué la petrolera chilena entregó todos sus activos en Argentina", "https://www.iprofesional.com/energia/430834-por-que-petrolera-chilena-entrego-todos-sus-activos-en-argentina", "ENAP vendió su filial argentina (incluida el Área Magallanes) a Oblitus, controlada por Xtellus Partners."],
    airbusTDF: ["Airbus — «The H145 in Tierra del Fuego» (2021)", "https://www.airbus.com/en/newsroom/stories/2021-12-the-h145-in-tierra-del-fuego", "Operación offshore y SAR para TotalEnergies desde Río Grande: plataformas a 10–50 NM de la costa, agua fría, vientos fuertes, IMC «muy frecuentes en estas latitudes»."],
    fsfWatery: ["Flight Safety Foundation — «Watery Illusions» (AeroSafety World, dic. 2011)", "https://flightsafety.org/asw-article/watery-illusions/", "Resumen del informe AAIB 1/2011 (EC225 G-REDU): ilusiones somatogravitatoria y oculogravitatoria en una aproximación nocturna a plataforma."],
    aaibREDU: ["AAIB — Informe 1/2011, EC225 LP G-REDU, 18 de febrero de 2009", "https://www.gov.uk/aaib-reports/report-on-the-accident-to-eurocopter-ec225-lp-super-puma-g-redu-near-the-eastern-trough-area-project-etap-central-production-facility-platform-in-the-north-sea-on-18-february-2009", "Informe oficial del amerizaje nocturno junto a la plataforma ETAP (Mar del Norte)."],
    aaibBLUN: ["AAIB — Resumen del informe 7/2008, SA365N G-BLUN (PDF)", "https://assets.publishing.service.gov.uk/media/5422ebc6ed915d13740000b7/Summary_AAR_7-2008__Aerospatiale_SA365N__G-BLUN_11-08.pdf", "Impacto contra el mar en una aproximación nocturna a la plataforma North Morecambe (2006): claves visuales insuficientes para juzgar distancia."],
    aeroBHYB: ["Aerossurance — S-76A G-BHYB: pérdida de control en aproximación nocturna en lanzadera (1987)", "https://aerossurance.com/helicopters/s76a-night-approach-loci/", "Análisis del incidente en la plataforma Fulmar: deslumbramiento de la antorcha, ráfagas descendentes, alertas de radioaltímetro mal configuradas."],
    aeroBLUN: ["Aerossurance — «29 Seconds to Impact» (G-BLUN, 2006)", "https://aerossurance.com/helicopters/29s-to-impact-fatal-night-offshore-approach/", "Análisis del accidente de North Morecambe y de la investigación del CAA sobre HTAWS offshore."],
    aeroREDU: ["Aerossurance — Night Offshore Helicopter Approach Water Impact (G-REDU, 2009)", "https://aerossurance.com/helicopters/night-offshore-helicopter-approach-water-impact/", "Análisis del G-REDU con las acciones posteriores: modos superiores acoplados, aproximación ARA o por compuerta visual, iluminación «Circle and H»."],
    cap437: ["UK CAA — CAP 437 «Standards for offshore helicopter landing areas»", "https://www.caa.co.uk/CAP437", "Norma de referencia mundial para helicubiertas: dimensiones, sectores libres de obstáculos, iluminación, información meteorológica y de la cubierta."],
    iogp690: ["IOGP — Report 690 «Offshore Helicopter Recommended Practices»", "https://www.iogp.org/bookstore/product/offshore-helicopter-recommended-practices/", "Prácticas recomendadas de la industria petrolera para contratar y operar helicópteros offshore."],
    skyOffshore: ["SKYbrary — Offshore Helicopter Operations", "https://skybrary.aero/articles/offshore-helicopter-operations", "Panorama de la operación offshore: amenazas, entorno, normativa y enlaces."],
    ohoBIG: ["FSF — BARS Offshore Helicopter Operations, Implementation Guidelines v2.1, dic. 2015 (PDF)", "https://flightsafety.org/wp-content/uploads/2016/09/OHO-BIG-v2.1-Dec-2015-spreads-WEB_0.pdf", "Guía de implementación comentada del estándar offshore de BARS."],
    nascimento: ["Nascimento, Majumdar y Jarvis — «Factors affecting safety during night visual approach segments for offshore helicopters» (2012)", "https://www.cambridge.org/core/journals/aeronautical-journal/article/abs/factors-affecting-safety-during-night-visual-approach-segments-for-offshore-helicopters/995FFB192749863B517F7E66437C38B2", "The Aeronautical Journal 116(1177): entrevistas a 33 pilotos; la desorientación espacial visual es la principal preocupación en la aproximación nocturna."],
    evBlackHole: ["Energy Voice (2016) — Pilotos del Mar del Norte y el «agujero negro» de la helicubierta", "https://energyvoice.com/?p=105039", "Plataforma iluminada y cubierta oscura; la CAP 437 pasó a exigir iluminación de círculo y «H» para operar de noche."],
    seaTempMag: ["Seatemperature.info — Temperatura del agua en el Estrecho de Magallanes", "https://seatemperature.info/strait-of-magellan-water-temperature.html", "Medias mensuales: mínimo en agosto (5,8 °C) y máximo en febrero (9,4 °C)."],
    windRGL: ["Windfinder — Estadísticas de viento, aeropuerto de Río Gallegos", "https://it.windfinder.com/windstatistics/rio_gallegos", "Observaciones 2010–2026: viento medio de 14 kt del oeste y ráfagas medias de 37 kt."],
    raac135: ["ANAC — RAAC Parte 135, Subparte D (operaciones VFR/IFR) (PDF)", "https://www.argentina.gob.ar/sites/default/files/2022/02/raac08parte135parte2.pdf", "135.205 (visibilidad VFR, remite a 91.155), 135.207 (referencias de superficie para helicópteros), 135.165 y 135.167 (operaciones prolongadas sobre el agua)."],
    opitoHUET: ["OPITO — Helicopter Underwater Escape Training (HUET)", "https://opito.com/news/opito-helicopter-underwater-escape-training-huet-instructional-video", "Estándar de la industria para el entrenamiento de escape subacuático de pasajeros y tripulantes."]
  });
  Object.assign(V, {
    vHUET: ["OPITO Helicopter Underwater Escape Training — Instructional Video", "https://www.youtube.com/watch?v=oNiK7s6r-sU", "Video oficial de OPITO (2025) sobre el entrenamiento de escape subacuático."],
    vAutoFPM: ["Automation and Flight Path Management (Leonardo)", "https://www.youtube.com/watch?v=fylU9KeBctU", "Video del fabricante de la familia AW sobre automatización y gestión de la trayectoria; citado en el análisis del G-REDU."],
    vNightDeck: ["Helicopter night deck landing", "https://www.youtube.com/watch?v=JS1ieT6mPzY", "Aterrizaje nocturno en helicubierta: ilustra el «agujero negro» de una cubierta sin iluminación de círculo y H (video citado por Energy Voice)."]
  });

  const A = (k) => `<a href="${L[k][1]}" target="_blank" rel="noopener">${L[k][0].split(" — ")[0]}</a>`;
  const CONF = (t) => H.warn("Dato a confirmar", `<p>${t}</p>`);
  const NOTA_LOCAL = H.info("Sobre la operación local", `<p>Lo publicado sobre la Base Magallanes es escaso: el sitio de Modena (${A("modenaWeb")}) indica el servicio de transporte a plataformas y la base en Cabo Vírgenes, y la prensa describe el yacimiento. Los datos de la operación (aeronave, tripulación, horario, cliente, plataformas y mínimos) los confirmó Operaciones de Modena en diciembre de 2026. Los procedimientos, límites y equipamiento concretos salen del <strong>Manual de Operaciones y del RFM</strong>; donde el curso no los tiene, lo marca como «dato a confirmar» o «propuesta didáctica».</p>`);
  const add = (id, title, html, quiz, extra) => AMPLIAR(id, Object.assign({ chapters: [{ title: "Offshore: " + title, html }], quiz }, extra || {}));
  const hrs = {};

  // ---------- M0: el escenario ----------
  add("m00", "el escenario de Cabo Vírgenes y el Estrecho de Magallanes", `
<p>Además de la operación sanitaria en tierra, Modena ofrece «transporte por helicóptero desde el continente a plataformas de extracción de gas y petróleo» y publica una <strong>Base Magallanes</strong> en la RP 1, km 10, Cabo Vírgenes, Santa Cruz (${A("modenaWeb")}). Este capítulo describe el escenario; los capítulos «Offshore» de cada módulo aplican el tema del módulo a ese escenario.</p>
<h3>El yacimiento</h3>
<ul>
<li><strong>Área Magallanes</strong>: cinco plataformas de producción de gas y petróleo en la desembocadura atlántica del Estrecho, unidas por ductos submarinos a la Batería de Recepción Magallanes, junto a Cabo Vírgenes. Produce desde 1994 y la prensa la describe como «la mayor operación offshore de Argentina» (${A("mpMagallanes")}).</li>
<li><strong>Distancias</strong>: la plataforma AM-2 está a unos <strong>14,8 km al sudeste de Cabo Vírgenes</strong> (${A("enerAM2")}); el ducto entre la costa de Faro Vírgenes y la AM-2 mide 18 km (${A("econoPIAM")}). Son vuelos cortos, de pocos minutos, pero siempre sobre agua fría.</li>
<li><strong>Titularidad</strong>: ENAP Sipetrol operó el área en consorcio con YPF; en junio de 2025 ENAP vendió su filial argentina, con el Área Magallanes incluida, a Oblitus (Xtellus Partners) (${A("iproENAP")}). Hoy la empresa opera como <strong>PSM (ex ENAP)</strong>, cliente de Modena.</li>
<li><strong>Lado chileno</strong>: ENAP Magallanes opera en Chile alrededor de 50 plataformas en el Estrecho (${A("mpMagallanes")}).</li>
</ul>
${H.key("La operación de Modena (confirmado por Operaciones, dic. 2026)", `<table>
<tr><th>Aspecto</th><th>Dato</th></tr>
<tr><td>Cliente</td><td>PSM (ex ENAP Sipetrol Argentina)</td></tr>
<tr><td>Plataformas</td><td><strong>AM2, AM3, AM5 y AM6</strong> del Área Magallanes</td></tr>
<tr><td>Aeronave</td><td>AW109</td></tr>
<tr><td>Tripulación</td><td>Uno o dos pilotos</td></tr>
<tr><td>Horario</td><td>Normalmente <strong>diurno</strong>; de noche solo misiones HEMS y siempre con dos pilotos</td></tr>
<tr><td>Mínimos meteorológicos</td><td>Los VFR de la <strong>RAAC 135</strong> (lado argentino)</td></tr>
</table>`)}
${CONF("Distancia, altura de la helicubierta, iluminación y obstáculos de cada plataforma (AM2, AM3, AM5, AM6); configuración del AW109 asignado (variante, AFCS, flotadores de emergencia, HTAWS).")}
<h3>El ambiente</h3>
<table>
<tr><th>Factor</th><th>Dato</th><th>Fuente</th></tr>
<tr><td>Temperatura del aire en Cabo Vírgenes</td><td>Media anual 6,3 °C; enero 10,2 °C; julio 2,2 °C; humedad relativa media 79 %</td><td>Climatología de Cabo Vírgenes (Wikipedia, «Cape Virgenes»)</td></tr>
<tr><td>Viento (aeropuerto de Río Gallegos, unos 130 km al norte)</td><td>Media de 14 kt del oeste; <strong>ráfagas medias de 37 kt</strong> (observaciones 2010–2026)</td><td>${A("windRGL")}</td></tr>
<tr><td>Temperatura del agua en el Estrecho</td><td>De 5,8 °C (agosto) a 9,4 °C (febrero) de media mensual</td><td>${A("seaTempMag")}</td></tr>
<tr><td>Experiencia de otro operador en la región</td><td>En Tierra del Fuego, con plataformas a 10–50 NM, las condiciones de vuelo por instrumentos son «muy frecuentes en estas latitudes» y el tiempo de supervivencia tras un amerizaje es «mínimo»</td><td>${A("airbusTDF")}</td></tr>
</table>
${CONF("Las cifras de viento son de Río Gallegos, no de Cabo Vírgenes ni de la plataforma. Para estadísticas propias de la zona (frecuencia de niebla, techo bajo, nieve y estado del mar) consultar al SMN o a los registros de la base.")}
<h3>Los DVE offshore, frente a los de tierra</h3>
<table>
<tr><th>En tierra (curso base)</th><th>Equivalente offshore</th><th>Por qué es peligroso</th></tr>
<tr><td>Brownout (polvo)</td><td>Rocío salino levantado por el rotor con viento fuerte y mar rompiente; sal seca en el parabrisas</td><td>Reduce la visión justo en la fase final; la sal no se limpia con el limpiaparabrisas en vuelo</td></tr>
<tr><td>Whiteout (nieve)</td><td>Nieve acumulada sobre la helicubierta o chubascos de nieve en la aproximación</td><td>Pérdida de contraste de las marcas de la cubierta y del horizonte</td></tr>
<tr><td>Terreno sin textura (salinas, nieve plana)</td><td><strong>Mar sin textura</strong>: calma chicha o noche sin luna</td><td>No hay claves de altura ni de velocidad; ilusión de estar más alto</td></tr>
<tr><td>Noche sin luz cultural</td><td><strong>«Agujero negro»</strong>: la plataforma iluminada sobre un mar negro, sin horizonte</td><td>Juicio erróneo del ángulo de aproximación y de la distancia</td></tr>
<tr><td>Niebla de radiación en el valle</td><td>Niebla marina o de advección y techos bajos sobre el Estrecho</td><td>Puede cubrir la plataforma mientras la costa sigue despejada, o al revés</td></tr>
</table>
${NOTA_LOCAL}`,
  [
    { q: "Según la prensa, la plataforma AM-2 del Área Magallanes está aproximadamente a:", o: ["50 NM al este de Río Gallegos", "14,8 km al sudeste de Cabo Vírgenes", "3 km al norte de Punta Dungeness", "120 km al sur de Río Grande"], a: 1, why: "EnerNews (2010) ubica la AM-2 a 14,8 km al SE de Cabo Vírgenes; el ducto desde la costa mide 18 km." },
    { q: "¿Cuál es el equivalente offshore más directo del brownout de las locaciones de tierra?", o: ["La turbulencia mecánica a sotavento de la grúa", "El parpadeo de las luces del perímetro de la cubierta", "El rocío salino levantado por el rotor y la sal en el parabrisas", "La reflexión del sol sobre el mar en calma"], a: 2, why: "Con viento fuerte y mar rompiente, el rocío y la sal reducen la visión en la fase final, como el polvo en tierra." },
    { q: "¿A qué plataformas del Área Magallanes vuela Modena desde la Base Magallanes para PSM (ex ENAP)?", o: ["AM2, AM3, AM5 y AM6", "Fénix, Vega Pléyade y Carina", "AM1, AM4 y AM7", "Solo a plataformas del lado chileno del Estrecho"], a: 0, why: "Según Operaciones de Modena (dic. 2026), la base vuela a AM2, AM3, AM5 y AM6. Fénix, Vega Pléyade y Carina son de TotalEnergies, frente a Tierra del Fuego." }
  ],
  { refs: ["Modena Air Service, sitio oficial (servicios, Base Magallanes y flota), consultado en diciembre de 2026.", "Mining Press, «Gas chileno: cómo trabaja Magallanes, de ENAP Sipetrol», 1/2/2016.", "EnerNews, «Se incendió plataforma de ENAP Sipetrol en el Estrecho de Magallanes», 9/9/2010.", "iProfesional, venta de los activos de ENAP en Argentina, 17/6/2025.", "Airbus, «The H145 in Tierra del Fuego», 2021."], links: ["modenaWeb", "mpMagallanes", "enerAM2", "iproENAP", "airbusTDF", "skyOffshore"], videos: [] });

  // ---------- M1: percepción ----------
  add("m01", "ilusiones sobre el mar y en la aproximación a una plataforma", `
<p>Sobre el agua, el piloto pierde las dos claves que más usa en tierra: el <strong>horizonte</strong> y la <strong>textura de la superficie</strong>. En el amerizaje del EC225 G-REDU (Mar del Norte, 2009) el AAIB señaló que «no había horizonte visible ni textura de la superficie y la apariencia de la plataforma era ambigua y confusa» (${A("aeroREDU")}).</p>
<h3>Las ilusiones que se repiten en los informes offshore</h3>
<table>
<tr><th>Ilusión</th><th>Mecanismo</th><th>Cómo aparece en la aproximación a plataforma</th></tr>
<tr><td>Somatogravitatoria y oculogravitatoria</td><td>La aceleración o desaceleración se siente como cabeceo</td><td>En el G-REDU, el AAIB las consideró probables, «combinadas con que ambos pilotos estaban concentrados en la plataforma» (${A("fsfWatery")})</td></tr>
<tr><td>Ángulo de aproximación constante falso</td><td>El piloto mantiene la plataforma en el mismo punto del parabrisas</td><td>El comandante del G-REDU fue levantando la nariz y eso daba «la impresión de que el ángulo de descenso era constante» (${A("fsfWatery")})</td></tr>
<tr><td>Plataforma más cerca y más baja</td><td>Reflejo de las luces en el agua, difuminado por la niebla</td><td>La plataforma «pudo parecer más cerca y más baja de lo que estaba» (${A("fsfWatery")})</td></tr>
<tr><td>Mar sin textura</td><td>Calma o noche: el agua no da escala</td><td>Se subestima la velocidad de descenso y se sobrestima la altura</td></tr>
<tr><td>Fascinación o fijación</td><td>Toda la atención en un punto luminoso</td><td>En el S-76A G-BHYB el comandante dijo sentirse «desorientado» e «hipnotizado» y ver dos plataformas una al lado de la otra (${A("aeroBHYB")})</td></tr>
</table>
${H.key("Idea fuerza", "<p>Lo que el boletín JST dice para el polvo vale igual para el mar de noche: cuando la vista no da referencias confiables, <strong>la información de vuelo está en los instrumentos</strong>. El piloto que monitorea vigila actitud, velocidad, régimen de descenso y radioaltímetro, y los canta.</p>")}
<h3>Aplicación en Cabo Vírgenes</h3>
<ul>
<li>Con la costa a la vista (hacia el oeste) el piloto tiene referencias en el tramo inicial; al virar hacia la plataforma con rumbo este, sobre todo al atardecer o de noche, <strong>el horizonte desaparece</strong>.</li>
<li>Los días de calma con bruma, poco frecuentes pero posibles en la zona, son los de mar sin textura.</li>
</ul>
${H.info("Diurno no quiere decir sin DVE", "<p>La operación offshore es normalmente diurna, pero de día también hay mar sin textura (calma con bruma), niebla marina, chubascos de nieve y sol bajo de frente en invierno. Las ilusiones de la tabla aparecen igual; la noche solo las agrava (misiones HEMS nocturnas, con dos pilotos).</p>")}
${CONF("Rumbos y perfiles habituales de aproximación a AM2, AM3, AM5 y AM6.")}`,
  [
    { q: "En el G-REDU (2009), además de las ilusiones vestibulares, ¿qué factor señaló el AAIB?", o: ["Ambos pilotos estaban concentrados en la plataforma y no en los instrumentos", "El copiloto volaba sin habilitación de vuelo por instrumentos", "La plataforma había apagado sus luces de obstáculo", "Una falla del motor durante la aproximación final"], a: 0, why: "El AAIB atribuyó la percepción errónea a ilusiones somatogravitatoria y oculogravitatoria combinadas con la concentración de ambos pilotos en la plataforma." },
    { q: "Mantener la plataforma fija en el mismo punto del parabrisas mientras se levanta la nariz puede:", o: ["Garantizar un ángulo de aproximación constante", "Dar la falsa impresión de un ángulo de descenso constante", "Compensar automáticamente el viento de cola", "Mejorar la percepción de la distancia"], a: 1, why: "FSF (Watery Illusions): al levantar la nariz, la plataforma seguía en el mismo lugar del parabrisas y el ángulo parecía constante." }
  ],
  { refs: ["Werfelman, L. «Watery Illusions». AeroSafety World, Flight Safety Foundation, diciembre de 2011 (sobre el informe AAIB 1/2011)."], links: ["fsfWatery", "aeroREDU"] });

  // ---------- M2: aerodinámica ----------
  add("m02", "viento, turbulencia de la plataforma y gases calientes", `
<p>La helicubierta no es una helisuperficie en campo abierto: está elevada, rodeada de estructura, grúas, chimeneas y, a veces, una antorcha. El viento patagónico (media de 14 kt y ráfagas medias de 37 kt en Río Gallegos, ${A("windRGL")}) interactúa con esa estructura.</p>
<h3>Fenómenos a considerar</h3>
<table>
<tr><th>Fenómeno</th><th>Efecto</th><th>Relación con el DVE</th></tr>
<tr><td>Turbulencia a sotavento de la estructura</td><td>Variaciones bruscas de sustentación y de guiñada en el estacionario y en la toma</td><td>Exige más carga de trabajo justo cuando la visión es menor</td></tr>
<tr><td>Gases calientes de turbinas y antorchas</td><td>Aire caliente que reduce la potencia disponible y puede producir caídas bruscas</td><td>En el S-76A G-BHYB se reportaron ráfagas descendentes de la antorcha que «superaron la capacidad de ascenso del helicóptero» (${A("aeroBHYB")})</td></tr>
<tr><td>Deslumbramiento de la antorcha</td><td>De noche la antorcha puede ser «ligeramente deslumbrante» (${A("aeroBHYB")})</td><td>Pérdida de adaptación a la oscuridad y de referencias de la cubierta</td></tr>
<tr><td>Viento de cola o cruzado en la aproximación</td><td>Mayor régimen de descenso y riesgo de anillos de vórtice si se pierde velocidad</td><td>Ver el caso del S-92 de Halifax (M0 y M11): gestión de la energía en DVE offshore</td></tr>
<tr><td>Rocío salino</td><td>Con viento fuerte y mar grueso, el rotor recircula agua y sal</td><td>Equivalente marino del brownout; la sal también afecta los motores (lavados)</td></tr>
</table>
${H.key("Regla práctica", "<p>La aproximación a la cubierta se planifica <strong>con el viento de frente</strong> y con la estructura y los gases calientes del lado contrario; la decisión de abortar se toma antes de entrar en la zona de turbulencia de la plataforma.</p>")}
${H.info("Dónde está el detalle", `<p>Las limitaciones de viento sobre la cubierta, los sectores libres de obstáculos y la información de turbulencia de cada plataforma salen de la norma de helicubiertas (${A("cap437")} es la referencia de la industria) y del informe de la plataforma.</p>`)}
${CONF("Límites de viento y de componente cruzada para la aeronave en la cubierta; ubicación de antorchas, venteos y escapes en cada plataforma del Área Magallanes.")}`,
  [
    { q: "En el incidente del S-76A G-BHYB (1987), los reportes mencionaban ráfagas descendentes causadas por:", o: ["La estela de un buque de apoyo cercano", "La antorcha (flare) de la plataforma", "El rotor de otro helicóptero en la cubierta", "La rotura de olas contra las patas de la plataforma"], a: 1, why: "Los reportes describían ráfagas descendentes de la antorcha que superaban la capacidad de ascenso del helicóptero." },
    { q: "¿Por qué los gases calientes de una plataforma son una amenaza en la aproximación?", o: ["Porque mejoran la sustentación y causan un ascenso inesperado", "Porque solo afectan a los helicópteros de motor alternativo", "Porque reducen la potencia disponible y pueden generar caídas bruscas", "Porque obligan a desconectar el piloto automático"], a: 2, why: "El aire caliente reduce la densidad y la potencia disponible y puede provocar caídas bruscas cerca de la cubierta." }
  ],
  { links: ["aeroBHYB", "cap437"] });

  // ---------- M3: el sitio ----------
  add("m03", "la helicubierta como sitio de aterrizaje", `
<p>En tierra, el piloto releva una helisuperficie que muchas veces no conoce. Offshore, la helicubierta es fija, está diseñada y tiene un responsable; el riesgo se desplaza a la <strong>calidad de la información</strong> que llega de la plataforma y a las ayudas visuales nocturnas.</p>
<h3>Elementos de la helicubierta (según la norma de referencia)</h3>
<ul>
<li><strong>Dimensiones y sectores libres de obstáculos</strong> en función del helicóptero que la usa (${A("cap437")}).</li>
<li><strong>Marcas</strong> de la cubierta (círculo de toma y «H») e <strong>iluminación nocturna</strong>: la CAP 437 pasó a exigir el círculo y la «H» iluminados para operar de noche en el sector británico, después de que los pilotos describieran el «agujero negro» de cubiertas oscuras en plataformas muy iluminadas (${A("evBlackHole")}).</li>
<li><strong>Información meteorológica</strong> de la plataforma: tras el G-BLUN, el AAIB recomendó que los observadores offshore estuvieran <strong>entrenados y equipados para medir con precisión el techo y la visibilidad</strong> (recomendación 2008-037, ${A("aaibBLUN")}).</li>
<li><strong>Estado de la cubierta</strong>: personal de cubierta, extinción, obstáculos temporales (grúas), nieve o hielo.</li>
</ul>
<h3>Lista de verificación offshore relacionada con el DVE</h3>
<table>
<tr><th>Ítem</th><th>Pregunta</th><th>Riesgo DVE si falla</th></tr>
<tr><td>Iluminación</td><td>¿Tiene círculo y H iluminados, perímetro y luces de estado operativas?</td><td>«Agujero negro», aterrizaje fuera de la zona de toma</td></tr>
<tr><td>Meteorología</td><td>¿Quién mide techo, visibilidad y viento, con qué equipo y con qué entrenamiento?</td><td>Salir con datos optimistas y encontrar IMC en la plataforma</td></tr>
<tr><td>Superficie</td><td>¿Nieve, hielo, sal acumulada o aceite en la cubierta?</td><td>Whiteout en la toma y pérdida de las marcas</td></tr>
<tr><td>Obstáculos</td><td>¿Grúas en movimiento o equipos temporales?</td><td>Colisión con obstáculos en el estacionario con poca visión</td></tr>
<tr><td>Antorcha y venteos</td><td>¿Hay antorcha activa o venteo programado?</td><td>Deslumbramiento, gases calientes</td></tr>
</table>
${H.info("Relación con BARS", "<p>Los controles de gestión de helipuertos y de vuelo de validación nocturno (OHO 5.2) y de evaluación de sitios (base 2.3) están en el capítulo «Conexión BARS» de este módulo y en M13.</p>")}
${CONF("Si las plataformas del Área Magallanes tienen iluminación de círculo y H, quién emite el informe meteorológico desde la plataforma, con qué instrumentos, y si existe un manual o ficha de cada helicubierta.")}`,
  [
    { q: "Tras el accidente del G-BLUN (2006), el AAIB recomendó respecto de los observadores meteorológicos offshore:", o: ["Que se reemplazaran por pronósticos de área", "Que se eliminaran en plataformas no tripuladas", "Que informaran solo el viento en la cubierta", "Que estuvieran entrenados y equipados para medir con precisión techo y visibilidad"], a: 3, why: "Recomendación 2008-037: los observadores offshore deben estar entrenados y equipados para medir el techo y la visibilidad con precisión." },
    { q: "La iluminación de «círculo y H» de la CAP 437 responde sobre todo al problema de:", o: ["El «agujero negro»: plataforma iluminada y cubierta oscura", "El encandilamiento por el sol bajo al mediodía", "La interferencia de radio con el buque de apoyo", "La corrosión salina de las luces de perímetro"], a: 0, why: "Los pilotos describían que la plataforma estaba iluminada pero la cubierta no se veía; el círculo y la H iluminados dan referencia de la zona de toma." }
  ],
  { refs: ["UK CAA. CAP 437, <em>Standards for offshore helicopter landing areas</em> (edición vigente).", "AAIB. Informe 7/2008, SA365N G-BLUN, recomendaciones 2008-032 a 2008-037."], links: ["cap437", "evBlackHole", "aaibBLUN"] });

  // ---------- M4: riesgo y decisión ----------
  add("m04", "evaluación de riesgo y decisión de ir / no ir sobre el agua", `
<p>Offshore cambian los dos lados de la balanza. Del lado de la <strong>probabilidad</strong>, los DVE de la zona (niebla, techos bajos, chubascos de nieve, noche) aparecen sin el relieve que en tierra da referencias. Del lado de la <strong>gravedad</strong>, cualquier aterrizaje fuera de la plataforma es un amerizaje en agua de 6 a 9 °C (${A("seaTempMag")}).</p>
<h3>Entorno hostil</h3>
<p>La normativa europea define como <strong>entorno hostil</strong>, entre otros, las zonas de mar abierto al norte de 45° N o al sur de 45° S que designe la autoridad (Reglamento (UE) 965/2012, Anexo I, definiciones). El Estrecho de Magallanes está a unos 52° S. Aunque la norma europea no rige en la Argentina, el criterio es útil: con agua fría, viento y mar grueso, la supervivencia depende del traje, del chaleco, de la balsa y de un rescate rápido.</p>
${CONF("Cómo trata la ANAC y el Manual de Operaciones de Modena la operación sobre el agua en la zona (entorno hostil o no, equipamiento obligatorio, flotadores de emergencia, trajes de inmersión).")}
<h3>Los mínimos: VFR de la RAAC 135</h3>
<p>La operación a plataformas se hace con los <strong>mínimos VFR de la RAAC 135</strong>. La sección 135.205 remite los requisitos de visibilidad a la Parte 91 (91.155), y la 135.207 agrega una exigencia clave para el DVE: nadie puede operar un helicóptero en VFR «a menos que dicha persona tenga referencias visuales con la superficie», suficientes de noche «para controlar con seguridad el helicóptero» (ANAC, RAAC Parte 135).</p>
${H.warn("Mínimo legal no es mínimo seguro", "<p>Sobre el mar, la «referencia visual con la superficie» que exige la 135.207 puede desaparecer aunque la visibilidad informada cumpla el mínimo: calma con bruma, niebla baja, chubasco de nieve. Si el piloto deja de ver la superficie del mar, <strong>ya no está en condiciones VFR</strong>, diga lo que diga el informe.</p>")}
<h3>Ítems offshore para la evaluación de riesgo (propuesta didáctica)</h3>
<table>
<tr><th>Ítem</th><th>Qué mirar</th><th>Disparador de decisión temprana</th></tr>
<tr><td>Techo y visibilidad en costa y en plataforma</td><td>Ambos informes, y la tendencia</td><td>Diferencia grande entre costa y plataforma: posible niebla marina en formación</td></tr>
<tr><td>Viento y ráfagas</td><td>Valores medios y ráfagas; dirección respecto de la cubierta</td><td>Ráfagas por encima del límite del MO o viento que obliga a aproximar con la estructura a barlovento</td></tr>
<tr><td>Estado del mar</td><td>Altura de ola y temperatura del agua</td><td>Mar por encima de la capacidad certificada de flotación de emergencia</td></tr>
<tr><td>Luz</td><td>Hora de puesta del sol y crepúsculo</td><td>Regreso previsto después del crepúsculo en un vuelo que no es HEMS (la noche offshore es solo HEMS y con dos pilotos)</td></tr>
<tr><td>Alternativa</td><td>Costa a pocos minutos; otra plataforma</td><td>Ninguna alternativa en VMC durante todo el vuelo</td></tr>
<tr><td>Presión de la misión</td><td>Cambio de turno, evacuación médica, carga urgente</td><td>Cualquier presión para «hacerlo igual» (ver OHO 10.1 en M13)</td></tr>
</table>
${H.key("Ventaja local", "<p>Con plataformas a unos 15–18 km de la costa, la <strong>vuelta a la costa</strong> casi siempre está a pocos minutos. Esa alternativa solo sirve si la costa sigue en VMC: la decisión de volver debe tomarse antes de perder referencias, no después.</p>")}
${H.warn("Lección de Nascimento y otros (2012)", `<p>Entre los factores que los pilotos offshore asociaron a la inseguridad en la aproximación nocturna estuvo <strong>volar con mínimos meteorológicos demasiado bajos</strong> (${A("nascimento")}). Si el operador fija mínimos propios por encima de los VFR de la RAAC 135, la barrera se refuerza.</p>`)}`,
  [
    { q: "Según la normativa europea, ¿qué zonas de mar abierto pueden designarse como entorno hostil?", o: ["Solo las que estén a más de 50 NM de la costa", "Las que tengan agua por debajo de 15 °C todo el año", "Las ubicadas al norte de 45° N o al sur de 45° S", "Las de profundidad mayor a 200 m"], a: 2, why: "Reglamento (UE) 965/2012, Anexo I: entre los entornos hostiles figuran las zonas de mar abierto al norte de 45° N o al sur de 45° S designadas por la autoridad." },
    { q: "Con plataformas a unos 15–18 km de la costa, la vuelta a la costa es una buena alternativa siempre que:", o: ["Se decida antes de perder las referencias visuales y la costa siga en VMC", "Se intente primero el aterrizaje en la plataforma", "El viento sea de cola para acortar el tiempo de vuelo", "El piloto automático esté desconectado"], a: 0, why: "La alternativa solo protege si se elige a tiempo y la costa está en VMC; después de perder referencias ya es una recuperación de IIMC." },
    { q: "La RAAC 135.207 exige, para operar un helicóptero en VFR:", o: ["Un techo mínimo de 1500 ft sobre el mar en todos los casos", "Tener referencias visuales con la superficie", "Volar siempre con dos pilotos sobre el agua", "Llevar radar meteorológico operativo"], a: 1, why: "La 135.207 establece que nadie puede operar un helicóptero en VFR sin referencias visuales con la superficie; sobre el mar, perder la vista del agua es salir de VFR aunque la visibilidad informada cumpla." }
  ],
  { refs: ["ANAC. RAAC Parte 135, secciones 135.205 y 135.207 (mínimos VFR y referencias de superficie para helicópteros).", "Reglamento (UE) 965/2012, Anexo I, definición de «entorno hostil».", "Nascimento, F. A. C., Majumdar, A. y Jarvis, S. «Factors affecting safety during night visual approach segments for offshore helicopters». <em>The Aeronautical Journal</em> 116(1177), 2012."], links: ["raac135", "nascimento", "seaTempMag"] });

  // ---------- M5: aterrizaje ----------
  add("m05", "aproximación y aterrizaje en helicubierta con visibilidad reducida", `
<p>Los tres accidentes offshore más estudiados de este curso (G-BHYB 1987, G-BLUN 2006, G-REDU 2009) ocurrieron en la <strong>aproximación final a la plataforma</strong>. El patrón es el mismo: aproximación visual con claves pobres, ángulo mal juzgado y monitoreo de instrumentos insuficiente.</p>
<h3>Qué cambió en la industria después de esos accidentes</h3>
<ul>
<li><strong>Monitoreo activo</strong>: el AAIB recomendó que el piloto que no vuela «monitoree activamente la aproximación y anuncie la distancia a la toma» y la altura (recomendación 2008-032, ${A("aaibBLUN")}).</li>
<li><strong>Procedimientos nocturnos</strong>: tras el G-REDU, el operador pasó a exigir de noche los <strong>modos superiores del piloto automático acoplados</strong> y una aproximación ARA (con radar de a bordo) o por <strong>compuerta visual</strong> (${A("aeroREDU")}).</li>
<li><strong>Estandarización</strong>: en el G-BHYB, el AAIB encontró «poca estandarización de las trayectorias de aproximación» (${A("aeroBHYB")}).</li>
</ul>
<h3>Perfil de aproximación con DVE (propuesta didáctica)</h3>
<table>
<tr><th>Tramo</th><th>Piloto a los mandos (PF)</th><th>Piloto monitor (PM)</th></tr>
<tr><td>Inicial</td><td>Rumbo contra el viento, estructura a sotavento, velocidad y altura del MO</td><td>Briefing de aborto: altura y distancia de decisión, rumbo de escape sin obstáculos</td></tr>
<tr><td>Compuerta (por ejemplo, distancia y altura fijas)</td><td>Decide si la aproximación está estabilizada y la cubierta a la vista</td><td>Canta «compuerta», velocidad, régimen de descenso, radioaltímetro</td></tr>
<tr><td>Final</td><td>Ángulo constante, sin perseguir la plataforma con la nariz</td><td>Canta distancia y altura a intervalos; vigila la actitud</td></tr>
<tr><td>Cubierta</td><td>Estacionario breve, toma en el círculo</td><td>Vigila la deriva y los obstáculos de su lado</td></tr>
<tr><td>Aborto</td><td>Motor y al aire hacia el rumbo de escape, actitud y potencia de instrumentos</td><td>Canta «motor y al aire», confirma ascenso positivo</td></tr>
</table>
${H.danger("No hay aterrizaje rodado", "<p>Las técnicas de tierra del curso base que usan carrera (despegue o aterrizaje rodado) no se aplican a una helicubierta. Ante rocío o nieve en la final, la opción es la <strong>aproximación estabilizada con referencias de la cubierta</strong> o el aborto, no una toma a ciegas.</p>")}
${H.info("Para el AW109 en VFR diurno", "<p>La aproximación ARA es un procedimiento por instrumentos de operadores IFR del Mar del Norte; en una operación VFR como la de la Base Magallanes, la lección aplicable es la <strong>compuerta visual</strong>: un punto fijo de distancia y altura donde la aproximación está estabilizada y la cubierta a la vista, o se aborta.</p>")}
${CONF("Procedimiento de aproximación a plataforma del MO de Modena para el AW109: altura y distancia de compuerta, callouts y uso del AFCS.")}`,
  [
    { q: "Después del G-REDU, el operador pasó a exigir de noche:", o: ["Aproximaciones visuales a baja altura sin piloto automático", "Modos superiores del piloto automático acoplados y aproximación ARA o por compuerta visual", "Aterrizajes solo con luz de luna llena", "Que el comandante vuele todas las aproximaciones desde el asiento izquierdo"], a: 1, why: "Según el análisis del caso, las acciones posteriores incluyeron modos superiores acoplados y aproximaciones ARA o de compuerta visual." },
    { q: "La recomendación 2008-032 del AAIB (G-BLUN) pide que el piloto que no vuela:", o: ["Se ocupe solo de las comunicaciones con la plataforma", "Tome los mandos en la final de forma automática", "Mantenga la vista en la cubierta durante toda la final", "Monitoree activamente la aproximación y anuncie distancia y altura"], a: 3, why: "El AAIB recomendó revisar los SOP para que el piloto que no vuela monitoree activamente y anuncie la distancia a la toma y la altura." }
  ],
  { links: ["aaibBLUN", "aeroREDU"], videos: ["vNightDeck"] });

  // ---------- M6: despegue ----------
  add("m06", "despegue desde la plataforma hacia el mar oscuro", `
<p>El despegue desde una helicubierta tiene un momento crítico propio: el helicóptero <strong>sale del borde de la cubierta</strong> y pasa en un instante de tener la estructura iluminada al lado a tener <strong>mar negro adelante</strong>. Es el mismo problema que el despegue en polvo o nieve del curso base, pero sin suelo cerca para recuperar referencias.</p>
<h3>Amenazas</h3>
<ul>
<li><strong>Ilusión somatogravitatoria</strong> al acelerar: la aceleración se siente como nariz arriba y el piloto tiende a bajar la nariz hacia el mar (ver M1).</li>
<li><strong>Pérdida súbita de referencias</strong> al dejar atrás las luces de la plataforma.</li>
<li><strong>Turbulencia y gases calientes</strong> al pasar por el borde de la cubierta con viento fuerte (ver M2).</li>
<li><strong>Rocío o nieve</strong> levantados en el estacionario sobre la cubierta.</li>
</ul>
<h3>Contramedidas (propuesta didáctica, subordinadas al RFM y al MO)</h3>
<table>
<tr><th>Fase</th><th>Acción</th></tr>
<tr><td>Antes de despegar</td><td>Briefing con rumbo de salida libre de obstáculos, procedimiento ante falla de motor y momento de pasar a instrumentos</td></tr>
<tr><td>Rotación y salida de la cubierta</td><td>El PF pasa a <strong>actitud y régimen de ascenso por instrumentos</strong> en cuanto deja de ver la cubierta; no busca afuera un horizonte que no existe</td></tr>
<tr><td>Ascenso inicial</td><td>El PM canta régimen de ascenso positivo, velocidad y altura; alerta ante cualquier régimen de descenso</td></tr>
<tr><td>Uso del AFCS</td><td>Si la aeronave lo permite, acoplar los modos de ascenso tan pronto como lo autorice el RFM</td></tr>
</table>
${H.key("Idea fuerza", "<p>De noche o con niebla, <strong>el despegue desde una plataforma es un despegue por instrumentos</strong> desde el primer segundo fuera de la cubierta.</p>")}
${CONF("Perfil de despegue desde helicubierta del MO (categoría de performance, altura de decisión, procedimiento ante falla de motor) para la aeronave asignada a la Base Magallanes.")}`,
  [
    { q: "En el despegue nocturno desde una plataforma, ¿cuándo debe el PF pasar a volar por instrumentos?", o: ["Al alcanzar 1000 ft sobre el mar", "Cuando el PM lo pida", "En cuanto deja de ver la cubierta al salir del borde", "Solo si se enciende una alerta del radioaltímetro"], a: 2, why: "Al dejar atrás la cubierta no hay referencias visuales confiables: el despegue pasa a ser por instrumentos desde ese momento." },
    { q: "La ilusión somatogravitatoria en el despegue desde una plataforma tiende a hacer que el piloto:", o: ["Baje la nariz hacia el mar porque siente que cabecea arriba", "Suba demasiado la nariz porque siente que cae", "Gire hacia la plataforma sin darse cuenta", "Reduzca la potencia por exceso de velocidad"], a: 0, why: "La aceleración se percibe como cabeceo arriba; la respuesta instintiva es bajar la nariz, peligrosa sobre el mar." }
  ]);

  // ---------- M7: CRM ----------
  add("m07", "coordinación de cabina y con la plataforma", `
<p>En el S-76A G-BHYB el AAIB concluyó que la aeronave se operaba «de una manera muy poco diferente a una operación monopiloto» aunque había dos pilotos, y que la respuesta del copiloto se demoró por un monitoreo débil (${A("aeroBHYB")}). En el G-BLUN, la orden de motor y al aire no fue clara y el traspaso de mandos fue impreciso (${A("aeroBLUN")}).</p>
<h3>El equipo offshore es más grande que la cabina</h3>
<table>
<tr><th>Integrante</th><th>Aporte a la gestión del DVE</th></tr>
<tr><td>Piloto a los mandos (PF)</td><td>Vuela por instrumentos cuando falta la vista; decide en la compuerta</td></tr>
<tr><td>Piloto monitor (PM)</td><td>Canta parámetros, distancia y altura; puede pedir el aborto sin discusión</td></tr>
<tr><td>Oficial de helicubierta (HLO) y personal de cubierta</td><td>Estado de la cubierta, obstáculos, nieve, viento real en la cubierta</td></tr>
<tr><td>Operador de radio u observador meteorológico de la plataforma</td><td>Techo, visibilidad, viento y tendencia; aviso de niebla en formación</td></tr>
<tr><td>Base Magallanes (despacho)</td><td>Seguimiento del vuelo y activación de la respuesta ante emergencia</td></tr>
</table>
<h3>Callouts recomendados en la final (propuesta didáctica)</h3>
${H.call("PM: «Compuerta: estabilizado, cubierta a la vista» / «No estabilizado: motor y al aire»\nPM: «Una milla, 400 pies... media milla, 300...»\nPM: «Régimen de descenso alto» / «Velocidad baja»\nPF: «Motor y al aire» (sin discusión, sin culpa)\nPM: «Ascenso positivo»")}
${H.info("Relación con BARS", "<p>OHO 1.5 (roles PF/PM y CRM) y el motor y al aire obligatorio sin culpa (OHO 3.1, base 5.9) se tratan en el capítulo «Conexión BARS» de este módulo.</p>")}
${H.warn("Cuando se vuela con un solo piloto", "<p>La Base Magallanes opera el AW109 con uno o dos pilotos. En monopiloto no hay PM que cante: las barreras pasan a ser el <strong>AFCS</strong>, las <strong>alertas del radioaltímetro</strong> fijadas según la cubierta, una compuerta de decisión definida antes de despegar y <strong>mínimos de decisión más conservadores</strong>. Los casos G-BHYB y G-BLUN muestran que aun con dos pilotos el monitoreo falla si no está escrito y entrenado; con uno, la autodisciplina es la única defensa. La noche offshore (solo HEMS) siempre es con dos pilotos.</p>")}
${CONF("Criterios del MO para asignar uno o dos pilotos a un vuelo diurno a plataforma, y existencia de HLO y observador meteorológico entrenado en AM2, AM3, AM5 y AM6.")}`,
  [
    { q: "¿Qué concluyó el AAIB sobre la operación del S-76A G-BHYB, aunque volaba con dos pilotos?", o: ["Que el copiloto tenía más experiencia que el comandante", "Que se operaba casi como una operación monopiloto", "Que los dos pilotos se turnaban sin briefing en cada tramo", "Que la plataforma impedía los callouts por radio"], a: 1, why: "El AAIB dijo que la aeronave se operaba «de una manera muy poco diferente a una operación monopiloto»." },
    { q: "En la operación offshore, ¿quién aporta el viento real y el estado de la cubierta?", o: ["El centro de control de área", "El piloto monitor desde la cabina", "El despacho de la base en tierra", "El oficial y el personal de helicubierta"], a: 3, why: "El HLO y el personal de cubierta informan el estado de la cubierta, los obstáculos y el viento en la cubierta." },
    { q: "En un vuelo monopiloto a plataforma, ¿qué reemplaza en buena medida el monitoreo de un segundo piloto?", o: ["El briefing del cliente antes del vuelo", "La comunicación con el buque de apoyo", "El AFCS, las alertas del radioaltímetro y una compuerta de decisión definida", "Un mayor tiempo de estacionario sobre la cubierta"], a: 2, why: "Sin PM, las barreras son la automatización, las alertas fijadas según la cubierta, la compuerta decidida de antemano y mínimos más conservadores." }
  ],
  { links: ["aeroBLUN"], videos: ["crmHelideck"] });

  // ---------- M8: instrumentos ----------
  add("m08", "radioaltímetro, HTAWS y piloto automático sobre el mar", `
<p>Sobre el agua no hay terreno que «avise»: el radioaltímetro es la única medida directa de la altura sobre el mar, y las alertas de altura son la última barrera antes del impacto.</p>
<h3>Lo que muestran los casos</h3>
<table>
<tr><th>Caso</th><th>Qué pasó con las alertas</th><th>Lección</th></tr>
<tr><td>G-BHYB (1987)</td><td>El bug del radioaltímetro del copiloto estaba por debajo de la altura de la cubierta (215 ft); las alertas de voz dieron poco aviso. El AAIB dijo que el sistema «no se usaba de manera ventajosa para la seguridad» (${A("aeroBHYB")})</td><td>Procedimiento escrito para fijar las alertas según la plataforma</td></tr>
<tr><td>G-BLUN (2006)</td><td>Según la investigación del CAA citada en el análisis, un HTAWS optimizado para offshore habría dado unos <strong>35 s</strong> de aviso, contra unos 7 s del AVAD (${A("aeroBLUN")})</td><td>Valor del HTAWS con modos offshore</td></tr>
<tr><td>G-REDU (2009)</td><td>La alerta de 100 ft del TAWS no sonó (probable falla no detectada) y la de 150 ft estaba suspendida; un AVAD habría dado unos 7 s contra 1,5 s del TAWS (${A("aeroREDU")})</td><td>Saber qué alertas están activas y verificar su funcionamiento</td></tr>
</table>
<h3>Automatización</h3>
<p>El estudio de Nascimento y otros (2012) incluyó las <strong>limitaciones del piloto automático</strong> entre los factores de riesgo de la aproximación nocturna offshore (${A("nascimento")}). La respuesta de la industria fue usar los modos superiores acoplados en la aproximación (ver M5) y entrenar la gestión de la trayectoria. El video de Leonardo sobre automatización y gestión de la trayectoria, en Recursos, es pertinente para la familia AW109 y AW139 de la flota.</p>
${H.key("Para el AW109 de la Base Magallanes", "<p>La barrera es el uso disciplinado de los modos del AFCS disponibles en la variante asignada y del radioaltímetro con alertas fijadas según la altura de cada cubierta. En vuelos monopiloto esas ayudas reemplazan buena parte del monitoreo que haría un segundo piloto (ver M7).</p>")}
${H.info("Relación con BARS", "<p>OHO 3.2 (automatización), 4.2 (TAWS Clase A) y 4.4 (radioaltímetro operativo de noche) están en el capítulo «Conexión BARS» de este módulo.</p>")}
${CONF("Equipamiento del AW109 asignado: variante (Power, Grand New u otra), HTAWS con modo offshore, radioaltímetro con alerta de voz, modos del AFCS, flotadores de emergencia.")}`,
  [
    { q: "En el G-REDU, ¿qué ocurrió con las alertas de altura?", o: ["Sonaron todas, pero la tripulación las ignoró", "El radioaltímetro estaba desconectado por MEL", "La alerta de 100 ft no sonó y la de 150 ft estaba suspendida", "La alerta de 500 ft sonó demasiado tarde"], a: 2, why: "La alerta fija de 100 ft no sonó (probable falla no detectada) y la tripulación había suspendido la de 150 ft." },
    { q: "Según la investigación del CAA citada sobre el G-BLUN, un HTAWS optimizado para offshore habría dado aproximadamente:", o: ["35 s de aviso, frente a unos 7 s del AVAD", "2 s de aviso, igual que el AVAD", "7 s de aviso, frente a 35 s del AVAD", "Ningún aviso, por estar sobre el mar"], a: 0, why: "El análisis cita unos 35 s de aviso con un HTAWS optimizado contra unos 7 s del AVAD en ese escenario." }
  ],
  { links: ["aeroBLUN", "aeroREDU", "nascimento"], videos: ["vAutoFPM"] });

  // ---------- M9: IIMC ----------
  add("m09", "IIMC sobre el Estrecho: niebla marina y chubascos de nieve", `
<p>Otro operador de la región describe las condiciones de vuelo por instrumentos como «muy frecuentes en estas latitudes» (${A("airbusTDF")}). En un vuelo de pocos minutos entre la costa y la plataforma, la IIMC aparece de forma típica por tres caminos:</p>
<ol>
<li><strong>Niebla marina o de advección</strong> que cubre la plataforma mientras la costa sigue despejada, o se forma detrás del helicóptero y cierra la vuelta.</li>
<li><strong>Chubascos de nieve</strong> que reducen la visibilidad a casi nada en segundos y borran el horizonte.</li>
<li><strong>Techo bajo</strong> que obliga a bajar para mantener el contacto con el agua hasta perder el horizonte.</li>
</ol>
${H.danger("La trampa del vuelo corto", `<p>«Son solo cinco minutos» empuja a salir con condiciones marginales. Con niebla marina, un vuelo corto puede terminar con la plataforma cubierta, la costa cerrándose y el mar como única referencia: el escenario del G-REDU, que bajó a 300 ft, entró en nube, subió y volvió a ver la plataforma a 400 ft antes de impactar (${A("aeroREDU")}).</p>`)}
<h3>Recuperación offshore (propuesta didáctica, subordinada al MO)</h3>
<table>
<tr><th>Paso</th><th>Acción</th></tr>
<tr><td>Reconocer</td><td>Ante la pérdida de horizonte, el PM canta «IMC» y el PF pasa a instrumentos</td></tr>
<tr><td>Actitud</td><td>Alas niveladas, actitud de ascenso, potencia de ascenso</td></tr>
<tr><td>Altitud</td><td>Ascender a la altitud mínima de seguridad del MO; las estructuras de las plataformas y los buques son los obstáculos</td></tr>
<tr><td>Rumbo</td><td>Alejarse de la plataforma y de otras estructuras</td></tr>
<tr><td>Comunicar y decidir</td><td>Declarar, pedir asistencia y elegir: aproximación por instrumentos en tierra, vuelta a una zona en VMC conocida o, si existe, procedimiento ARA</td></tr>
</table>
${H.info("En una operación VFR", "<p>La operación a plataformas es VFR (RAAC 135). La IIMC es, por definición, una situación fuera de lo planificado: la mejor recuperación es no necesitarla, con decisión temprana de volver a la costa (M4). Si ocurre, se aplica el procedimiento IIMC del MO de Modena para el AW109.</p>")}
${CONF("Altitud mínima de seguridad en la zona del Área Magallanes, aeródromo de alternativa con aproximación por instrumentos (por ejemplo, Río Gallegos) y procedimiento IIMC del MO para el AW109.")}`,
  [
    { q: "En un vuelo corto entre la costa y la plataforma, ¿qué fenómeno puede cubrir la plataforma mientras la costa sigue despejada?", o: ["La niebla de radiación del valle", "La bruma de polvo del yacimiento", "El humo de la antorcha", "La niebla marina o de advección"], a: 3, why: "La niebla marina o de advección se forma sobre el agua y puede cubrir la plataforma con la costa todavía despejada." },
    { q: "En una IIMC cerca de una plataforma, además de ascender, ¿qué hay que hacer con el rumbo?", o: ["Mantenerlo hacia la plataforma para no perderla", "Alejarse de la plataforma y de otras estructuras", "Orbitar la plataforma a baja altura hasta verla", "Seguir el ducto submarino hacia la costa"], a: 1, why: "Las estructuras de las plataformas y los buques son los obstáculos: la recuperación se hace alejándose de ellas." }
  ],
  { links: ["airbusTDF"] });

  // ---------- M10: noche ----------
  add("m10", "noche sobre el mar y el «agujero negro» de la cubierta", `
<p>El estudio de Nascimento, Majumdar y Jarvis (2012) estima que la tasa de accidentes nocturnos offshore es <strong>unas cinco veces mayor</strong> que la diurna. A partir de entrevistas a 33 pilotos, la desorientación espacial visual fue «la principal preocupación». Los factores identificados fueron la comunicación deficiente entre pilotos, la <strong>pérdida de la técnica de barrido de instrumentos en los meses de verano</strong>, las limitaciones del piloto automático y volar con mínimos demasiado bajos (${A("nascimento")}).</p>
${H.key("Aplicación en Patagonia sur", "<p>Cerca de los 52° S, los días de verano son muy largos y casi no hay vuelo nocturno; en invierno las noches son largas. Es el mismo efecto estacional que describen los pilotos del Mar del Norte: <strong>la destreza nocturna se pierde en verano y se necesita en otoño</strong>. Conviene programar entrenamiento y chequeos nocturnos antes del otoño.</p>")}
<h3>El «agujero negro»</h3>
<p>Los pilotos del Mar del Norte describen que, de noche, la plataforma está muy iluminada pero la cubierta no se ve: «el piloto no tiene idea de si la cubierta está libre; vuela a ciegas» (${A("evBlackHole")}). La respuesta fue la iluminación de círculo y H (ver M3). En el G-BHYB, en cambio, las luces de los pisos de la plataforma daban buenas claves de altura, pero la distancia seguía siendo «muy difícil» de juzgar (${A("aeroBHYB")}).</p>
<h3>Medevac nocturno desde plataforma</h3>
<p>En la Base Magallanes, la operación offshore nocturna existe <strong>solo para misiones HEMS y siempre con dos pilotos</strong>. Es el vuelo de mayor riesgo de la base: se suman la urgencia médica, la noche sobre el mar y la menor práctica nocturna, porque el resto de la operación es diurna. La política de medevac nocturno de BARS (OHO 10.2: solo ante riesgo de vida y con la última palabra del piloto al mando) está en el capítulo «Conexión BARS» de este módulo y en M13.</p>
${CONF("Recencia nocturna en cubierta exigida a los pilotos de la base, iluminación nocturna de AM2, AM3, AM5 y AM6 y procedimiento HEMS nocturno a plataforma en el MO.")}`,
  [
    { q: "Según Nascimento y otros (2012), la tasa de accidentes nocturnos offshore respecto de la diurna es aproximadamente:", o: ["La mitad", "Igual", "El doble", "Cinco veces mayor"], a: 3, why: "El estudio estima que la tasa nocturna es unas cinco veces mayor que la diurna." },
    { q: "¿Qué factor estacional mencionaron los pilotos en ese estudio?", o: ["La pérdida de la técnica de barrido de instrumentos en los meses de verano", "El aumento de la niebla en primavera", "La fatiga por guardias largas en invierno", "El deslumbramiento solar en otoño"], a: 0, why: "Con noches cortas en verano se vuela poco de noche y se pierde la técnica de barrido de instrumentos." },
    { q: "En la Base Magallanes, ¿cuándo se vuela de noche a las plataformas?", o: ["En los cambios de turno de invierno, con un piloto", "Nunca, la operación es exclusivamente diurna", "Cuando la luna supera el 50 % de iluminación", "Solo en misiones HEMS y siempre con dos pilotos"], a: 3, why: "Según Operaciones de Modena, la operación offshore es normalmente diurna; de noche solo HEMS y con dos pilotos." }
  ],
  { refs: ["Nascimento, Majumdar y Jarvis (2012), <em>The Aeronautical Journal</em> 116(1177): tasa nocturna y factores de la aproximación visual nocturna offshore."], links: ["nascimento", "evBlackHole"], videos: ["vNightDeck"] });

  // ---------- M11: casos ----------
  add("m11", "casos analizados de aproximación a plataforma y un caso local", `
<p>Los casos siguen el formato del módulo: hechos, decisión clave y control. El caso del S-92 de Halifax (2019) ya está en este módulo.</p>
<h3>1. S-76A G-BHYB, Mar del Norte, 9 de diciembre de 1987 (${A("aeroBHYB")})</h3>
<p><em>Hechos</em>: cuarto tramo de una lanzadera nocturna; en la aproximación a la plataforma Fulmar el helicóptero perdió velocidad y descendió hasta tocar el agua; el copiloto detuvo el descenso y aterrizaron sin heridos. <em>Decisión clave</em>: el monitoreo del copiloto, demorado por la dificultad de juzgar la situación. <em>Control</em>: operación de dos pilotos real, procedimiento para las alertas del radioaltímetro, trayectorias estandarizadas.</p>
<h3>2. SA365N G-BLUN, North Morecambe, 27 de diciembre de 2006 (${A("aaibBLUN")})</h3>
<p><em>Hechos</em>: aproximación nocturna con mal tiempo; el copiloto perdió el control, el helicóptero pasó la plataforma e impactó el mar; murieron los 7 ocupantes. Las claves visuales «no daban la información necesaria para percibir normalmente la distancia». <em>Decisión clave</em>: aproximación visual sin monitoreo instrumental suficiente; traspaso de mandos impreciso. <em>Control</em>: PM que anuncia distancia y altura, entrenamiento en simulador, observadores meteorológicos entrenados.</p>
<h3>3. EC225 G-REDU, plataforma ETAP, 18 de febrero de 2009 (${A("aeroREDU")})</h3>
<p><em>Hechos</em>: noche, niebla y techo bajo; visibilidad informada de unos 0,5 NM; sin horizonte ni textura del mar; ambos pilotos concentrados en la plataforma; amerizaje con los 18 ocupantes sobrevivientes. <em>Decisión clave</em>: continuar la aproximación visual en condiciones ambiguas. <em>Control</em>: modos superiores acoplados, aproximación ARA o por compuerta visual, iluminación de círculo y H, HTAWS optimizado.</p>
<h3>4. Caso local: incendio de la plataforma AM-2, septiembre de 2010 (${A("enerAM2")})</h3>
<p><em>Hechos</em>: incendio en el módulo habitacional de la AM-2, a 14,8 km al SE de Cabo Vírgenes. Los ocho tripulantes abandonaron la plataforma en una cápsula y los recogió el buque de apoyo <em>Golondrina de Mar</em>. Según una de las fuentes citadas, el traslado en helicóptero quedaba sujeto a la mejora del tiempo. <em>Lección para el DVE</em>: en una emergencia real en el Área Magallanes, la meteorología puede impedir el uso del helicóptero justo cuando más se lo necesita. La respuesta ante emergencias no puede depender de un solo medio.</p>
${H.warn("Fuente periodística", "<p>El caso local proviene de notas de prensa de 2010 con versiones parciales; no se encontró un informe técnico público.</p>")}
<h3>Patrón común</h3>
<table>
<tr><th>Caso</th><th>DVE</th><th>Fase</th><th>Barrera que faltó</th></tr>
<tr><td>G-BHYB</td><td>Noche, deslumbramiento</td><td>Aproximación</td><td>Monitoreo y alertas</td></tr>
<tr><td>G-BLUN</td><td>Noche, llovizna, sin horizonte</td><td>Aproximación</td><td>Monitoreo instrumental, callouts</td></tr>
<tr><td>G-REDU</td><td>Noche, niebla, sin textura</td><td>Aproximación</td><td>Aproximación instrumental, alertas activas</td></tr>
<tr><td>AM-2</td><td>Meteorología adversa</td><td>Emergencia en plataforma</td><td>Medio alternativo de evacuación (sí existía: cápsula y buque)</td></tr>
</table>`,
  [
    { q: "En el G-BLUN (2006), ¿qué dijo el AAIB sobre las claves visuales de la aproximación?", o: ["Que la tripulación no las vio por el encandilamiento del sol", "Que la plataforma tenía la cubierta iluminada con círculo y H", "Que no daban la información necesaria para percibir normalmente la distancia", "Que eran adecuadas y el problema fue mecánico"], a: 2, why: "El informe dice que las claves visuales no daban la información necesaria para la percepción normal de la distancia." },
    { q: "En el incendio de la AM-2 (2010), ¿cómo abandonó la tripulación la plataforma?", o: ["En una cápsula, y la recogió un buque de apoyo", "En helicóptero, de noche, con NVG", "Por una pasarela hacia otra plataforma", "Por el ducto de servicio hacia la costa"], a: 0, why: "Según la prensa, los ocho tripulantes salieron en una cápsula de abandono y los recogió el buque Golondrina de Mar." }
  ],
  { refs: ["AAIB. Informe 1/2011, EC225 LP G-REDU (18/2/2009).", "AAIB. Informe 7/2008, SA365N G-BLUN (27/12/2006).", "Aerossurance, análisis del S-76A G-BHYB (9/12/1987).", "EnerNews, incendio de la plataforma AM-2, 9/9/2010."], links: ["aaibREDU", "aaibBLUN", "aeroBHYB", "enerAM2"] });

  // ---------- M12: entrenamiento ----------
  add("m12", "entrenamiento y supervivencia para la operación offshore", `
<p>El entrenamiento offshore agrega dos capas al programa de DVE del curso: la <strong>aproximación y el despegue de plataforma con referencias degradadas</strong> y la <strong>supervivencia en el agua</strong>.</p>
<h3>Componentes propuestos (propuesta didáctica)</h3>
<table>
<tr><th>Componente</th><th>Contenido</th><th>Fuente o fundamento</th></tr>
<tr><td>Simulador</td><td>Aproximación nocturna a plataforma con niebla y sin horizonte; despegue por instrumentos desde la cubierta; IIMC sobre el mar</td><td>Tras el G-BLUN, el AAIB recomendó entrenamiento y chequeo periódico en simulador (2008-035, ${A("aaibBLUN")})</td></tr>
<tr><td>Recencia nocturna en cubierta</td><td>Referencia BARS: 3 despegues y aterrizajes nocturnos en 90 días (OHO 4.3, ver M10 y M13)</td><td>Estándar BARS Offshore</td></tr>
<tr><td>Antes del otoño</td><td>Refresco de barrido de instrumentos y de aproximaciones nocturnas</td><td>Pérdida de destreza en verano (${A("nascimento")})</td></tr>
<tr><td>HUET y supervivencia en el mar</td><td>Escape subacuático, uso de chaleco, traje, balsa y respirador de emergencia</td><td>Estándar de la industria (${A("opitoHUET")})</td></tr>
<tr><td>Chequeo en línea</td><td>Antes de volar en una zona nueva con contrato de largo plazo</td><td>BARS base 1.3 (ver M12, «Conexión BARS»)</td></tr>
<tr><td>CRM con la plataforma</td><td>Briefing con HLO y observador meteorológico; ejercicios conjuntos</td><td>Ver M7</td></tr>
</table>
<h3>Escenarios de evaluación sugeridos</h3>
<ol>
<li>Aproximación diurna a plataforma con chubasco de nieve que entra en la final: ¿se aborta en la compuerta?</li>
<li>Vuelta a la costa con niebla marina que se cierra detrás: ¿se decide a tiempo?</li>
<li>Despegue nocturno con falla del AFCS al salir de la cubierta: ¿se mantiene la actitud por instrumentos?</li>
<li>Rocío salino en el parabrisas en la final con viento fuerte: ¿se mantiene la referencia de la cubierta o se aborta?</li>
</ol>
${CONF("Programa vigente de Modena para pilotos offshore: HUET (proveedor y frecuencia), simulador, recencia en cubierta y chequeos.")}`,
  [
    { q: "Tras el G-BLUN, la recomendación 2008-035 del AAIB se refería a:", o: ["Prohibir los vuelos nocturnos a plataformas", "Entrenamiento y chequeo periódico en simulador", "Aumentar la cantidad de pasajeros por vuelo", "Reemplazar el AVAD por un TCAS"], a: 1, why: "La recomendación pide entrenamiento y chequeo periódico en un dispositivo de entrenamiento sintético aprobado." },
    { q: "¿Qué entrenamiento específico de supervivencia agrega la operación offshore?", o: ["Primeros auxilios en altura", "Extinción de incendios en hangar", "Escape subacuático del helicóptero (HUET)", "Rescate en espacios confinados"], a: 2, why: "El HUET prepara a tripulantes y pasajeros para escapar de un helicóptero hundido o volcado." }
  ],
  { links: ["opitoHUET", "aaibBLUN"], videos: ["vHUET"] });

  // ---------- M13: BARS y Modena ----------
  add("m13", "la Base Magallanes bajo la lupa BARS", `
<p>El capítulo «BARS por dentro» presenta el estándar <strong>BARS Offshore Helicopter Operations (OHO)</strong> como buena práctica de referencia. Para la Base Magallanes, que vuela a plataformas, OHO deja de ser solo una referencia: es el estándar que puede exigir el cliente. Esta tabla aplica los controles ya descritos en el «Mapa de controles BARS» a la operación de Cabo Vírgenes, sin repetir su texto.</p>
<table>
<tr><th>Control (numeración OHO v3)</th><th>Amenaza DVE en el Estrecho</th><th>Evidencia que pediría un auditor</th></tr>
<tr><td>OHO 3.1 — Motor y al aire obligatorio sin culpa</td><td>Chubasco de nieve o rocío en la final</td><td>Procedimiento de compuerta y registros de abortos sin consecuencias disciplinarias</td></tr>
<tr><td>OHO 3.2 — Automatización</td><td>Aproximación sin horizonte</td><td>Política de uso del AFCS en la aproximación y el despegue de plataforma</td></tr>
<tr><td>OHO 4.2 — TAWS Clase A</td><td>Descenso inadvertido hacia el mar</td><td>HTAWS con base de datos al día y entrenamiento en alertas</td></tr>
<tr><td>OHO 4.3 — Noche e IFR</td><td>HEMS nocturno a plataforma</td><td>Tripulación de dos (Modena ya lo exige de noche), recencia nocturna en cubierta, simulador</td></tr>
<tr><td>OHO 4.4 — Radioaltímetro</td><td>Mar sin textura</td><td>Radioaltímetro con alerta sonora operativo y procedimiento para fijar las alertas</td></tr>
<tr><td>OHO 5.2 — Gestión de helipuertos</td><td>Cubierta oscura, obstáculos temporales</td><td>Responsable por plataforma y vuelo de validación nocturno tras cambios</td></tr>
<tr><td>OHO 6.3 — Meteorología adversa</td><td>Viento de 37 kt en ráfagas, niebla marina</td><td>Límites escritos de viento, techo, visibilidad y estado del mar</td></tr>
<tr><td>OHO 10.1 y 10.2 — Convocatoria de emergencia y medevac nocturno</td><td>Evacuación médica desde plataforma con mal tiempo</td><td>Evaluación de riesgo separada de la urgencia; política de medevac nocturno</td></tr>
<tr><td>Base 13.0 — Defensas ante accidente</td><td>Amerizaje en agua de 6 a 9 °C</td><td>Plan de respuesta, ELT, seguimiento satelital, chalecos, trajes, balsas, HUET</td></tr>
</table>
<h3>Lo que la Base Magallanes agrega al Bowtie de DVE de Modena</h3>
<ul>
<li><strong>Amenazas nuevas</strong>: mar sin textura, «agujero negro», niebla marina, rocío salino, turbulencia y gases calientes de la plataforma.</li>
<li><strong>Controles preventivos</strong>: aproximación estabilizada con compuerta, callouts de distancia y altura, modos acoplados, alertas fijadas según la cubierta, límites de viento y de estado del mar, información meteorológica confiable de la plataforma.</li>
<li><strong>Defensas</strong>: flotadores, chalecos y trajes, balsas, ELT y seguimiento, HUET, buque de apoyo y plan de respuesta conjunto con la plataforma.</li>
</ul>
<h3>Datos a completar por Operaciones</h3>
<table>
<tr><th>Dato</th><th>Valor</th></tr>
<tr><td>Cliente</td><td>PSM (ex ENAP) — confirmado</td></tr>
<tr><td>¿El contrato exige BARS? ¿Qué versión?</td><td></td></tr>
<tr><td>Plataformas</td><td>AM2, AM3, AM5 y AM6 — confirmado</td></tr>
<tr><td>Aeronave</td><td>AW109 — confirmado. Variante y equipamiento offshore (flotadores, HTAWS, AFCS): a completar</td></tr>
<tr><td>Tripulación y horario</td><td>Uno o dos pilotos de día; de noche solo HEMS con dos pilotos — confirmado</td></tr>
<tr><td>Mínimos</td><td>VFR de la RAAC 135 — confirmado. Límites de viento y estado del mar: a completar</td></tr>
<tr><td>Medios de rescate disponibles (buque, SAR)</td><td></td></tr>
</table>
${NOTA_LOCAL}`,
  [
    { q: "Para la Base Magallanes, el estándar BARS Offshore (OHO):", o: ["Es solo una lectura de referencia sin relación con la operación", "Reemplaza al Manual de Operaciones aprobado por la ANAC", "Solo se aplica a las plataformas del lado chileno", "Puede ser el estándar que exija el cliente para los vuelos a plataformas"], a: 3, why: "En los vuelos a plataformas, OHO deja de ser solo una referencia y puede ser exigido por el contratante; complementa y no reemplaza la regulación." },
    { q: "¿Qué control BARS agrupa las defensas como ELT, seguimiento satelital y equipos de supervivencia?", o: ["Base 2.3", "OHO 3.2", "OHO 6.3", "Base 13.0"], a: 3, why: "La amenaza 13.0 del estándar base reúne las defensas ante accidente: respuesta a emergencias, ELT, seguimiento y supervivencia." }
  ],
  { refs: ["Flight Safety Foundation. <em>BARS Offshore Helicopter Operations — Implementation Guidelines</em>, v2.1, diciembre de 2015.", "IOGP. Report 690, <em>Offshore Helicopter Recommended Practices</em>."], links: ["ohoBIG", "iogp690", "modenaWeb"] });

  // ---------- Horas ----------
  COURSE.modules.forEach((m) => { m.hours += 1; }); // un capítulo offshore por módulo
})();
