// Fichas de los accidentes e incidentes citados en el curso (dic. 2026).
// Cada ficha: qué pasó, qué concluyó la investigación oficial y qué medidas siguieron, con enlace al informe.
// Este archivo agrega:
//   1) en cada módulo, antes de «Recursos», un capítulo con las fichas de los casos que ese módulo menciona
//      (se detectan buscando las claves `match` en los capítulos y preguntas del módulo);
//   2) el anexo «F. Accidentes citados en el curso» con todas las fichas.
// Debe cargarse después de todos los módulos y extensiones y antes de app.js / COURSE.finalize().
(function () {
  const a = (href, txt) => `<a href="${href}" target="_blank" rel="noopener">${txt}</a>`;
  const ficha = (f) => `
<div class="box acc" id="acc-${f.id}">
<h3>${f.title}</h3>
<table>
<tr><th>Fecha y lugar</th><td>${f.when}</td></tr>
<tr><th>Aeronave y operador</th><td>${f.aircraft}</td></tr>
<tr><th>Tipo de vuelo</th><td>${f.flight}</td></tr>
<tr><th>Ocupantes y resultado</th><td>${f.outcome}</td></tr>
<tr><th>Investigación</th><td>${f.inv}</td></tr>
</table>
<h4>Qué pasó</h4>${f.what}
<h4>Qué concluyó la investigación</h4>${f.findings}
${f.actions ? `<h4>Recomendaciones y medidas posteriores</h4>${f.actions}` : ""}
<h4>Lección para nuestra operación</h4>${f.lesson}
${f.note ? `<p class="meta"><strong>Nota de verificación:</strong> ${f.note}</p>` : ""}
<p class="meta">Fuentes: ${f.src}</p>
</div>`;

  const ACC = [
    // ---------------- Argentina (JST / JIAAC) ----------------
    {
      id: "lqfka", match: [/LQ-FKA/, /Villa Ojo de Agua/],
      title: "LQ-FKA — BK117-C2, Villa Ojo de Agua, Santiago del Estero (13/11/2023)",
      when: "13 de noviembre de 2023, 23:15 h (UTC−3). Cancha de fútbol del Club Atlético Instituto, Villa Ojo de Agua (Santiago del Estero).",
      aircraft: "Airbus Helicopters BK117-C2 (EC145), matrícula pública LQ-FKA. Dirección Provincial de Aviación Civil (DPAC) de Santiago del Estero.",
      flight: "Aviación general (RAAC 91), nocturno, traslado de una autoridad provincial. Despegue 22:25 h del aeropuerto de Santiago del Estero; unos 50 min en VMC.",
      outcome: "4 ocupantes (2 tripulantes, 2 pasajeros), sin lesionados. Daños en la ballesta del esquí izquierdo; excedencia de momento de mástil del 109,3 %. Clasificado como <strong>incidente grave</strong>.",
      inv: `JST, Informe de Seguridad Operacional, expediente 135571047/23 (IF-2024-102181318-APN-DNISAE#JST). ${a("https://so.jst.gob.ar/sucesos/2740", "so.jst.gob.ar/sucesos/2740")}`,
      what: `<p>El sitio elegido era una cancha de fútbol de tierra con sectores de pasto, con alambrado perimetral y torres de iluminación. Durante la aproximación final (rumbo 050°) un mecánico de la dotación actuó como señalero y, a pedido de la tripulación, se apagaron algunos reflectores para evitar el encandilamiento. Entre 1 y 2 m de altura el flujo del rotor levantó gran cantidad de tierra y la tripulación perdió de golpe las referencias visuales. Con obstáculos alrededor decidió continuar el descenso y aterrizar lo antes posible: hubo un pequeño rebote y la aeronave se detuvo. Después del vuelo el indicador registró un 109,3 % de momento de mástil, la aeronave volvió al taller por tierra y se aplicó la inspección por aterrizaje brusco (hard landing): sin hallazgos estructurales en el fuselaje, con reemplazo de componentes del tren.</p>
<p>El piloto tenía 1806 h totales (1793 en el tipo) pero solo <strong>4,6 h en los últimos 90 días</strong>; el copiloto, licencia de piloto privado y 300 h.</p>`,
      findings: `<p>Conclusiones referidas al incidente (§3.1 del informe):</p>
<ul><li>La superficie de aterrizaje (campo de fútbol) no fue regada antes de la operación.</li>
<li>En la aproximación final el flujo del rotor principal levantó tierra de la superficie.</li>
<li>La tripulación perdió la referencia visual con el terreno en un entorno degradado por brownout, agravado por la operación nocturna.</li>
<li>La aeronave realizó un aterrizaje brusco.</li></ul>
<p>Otros factores de riesgo (sin relación causal directa): la DPAC no tenía procedimientos de operación formalizados, y desde 2015 la JST había emitido varias recomendaciones por sucesos parecidos (entre ellos LQ-BHT) que no se habían traducido en normas. El boletín de la JST agrega la omisión del fenómeno en la planificación, la capacitación limitada del apoyo terrestre y la comunicación radial insuficiente sobre el terreno, y considera <strong>adecuada</strong> la decisión de continuar el descenso dados los obstáculos.</p>`,
      actions: `<ul><li>La DPAC elaboró procedimientos para operaciones nocturnas (preparación, verificaciones, aproximación y despegue), con énfasis en la comunicación con el apoyo terrestre en lugares no homologados.</li>
<li>RSO AE-2059-24 a la ANAC: regular el uso de aeronaves públicas y estatales (organización de las DPAC, procedimientos, entrenamiento, documentación y gestión de la seguridad). Estado: abierta.</li></ul>`,
      lesson: `<p>Es el caso central del boletín y del curso: el sitio “conocido” no estaba evaluado, no se regó, no había un procedimiento escrito para la noche y la experiencia total no compensó la falta de práctica reciente ni los controles que faltaban.</p>`,
      src: `${a("https://so.jst.gob.ar/static/informes/AE/2023/111323-135571047/ISO-135571047-23.pdf", "JST, Informe de Seguridad Operacional LQ-FKA (PDF)")} · JST (2026), Boletín «Helicópteros: entornos visuales degradados», §4.`
    },
    {
      id: "lqbht", match: [/LQ-BHT/],
      title: "LQ-BHT — Bell 407, Valle Fértil, San Juan (11/10/2013)",
      when: "11 de octubre de 2013, alrededor de las 15:30–15:50 h. Departamento de Valle Fértil, San Juan.",
      aircraft: "Bell 407, matrícula pública LQ-BHT. Dirección Provincial de Aeronáutica de San Juan.",
      flight: "Vuelo oficial (RAAC 91) con el gobernador de la provincia y legisladores a bordo; despegue desde un lugar no preparado.",
      outcome: "5 ocupantes: 1 fallecida (una diputada nacional) y 4 heridos, entre ellos el gobernador y el piloto. Aeronave destruida.",
      inv: `JIAAC (hoy JST), Informe Final, expediente 699/13 (2015). ${a("https://jst.gob.ar/files/69913.pdf", "jst.gob.ar/files/69913.pdf")}`,
      what: `<p>En el despegue, el flujo del rotor levantó una nube de polvo sobre suelo árido. El piloto perdió la visibilidad, se desorientó y perdió el rumbo; el helicóptero tocó una línea eléctrica y cayó a tierra. El piloto tenía más de 1000 h de vuelo.</p>`,
      findings: `<p>Según el resumen que hace la propia JST en el informe del LQ-FKA, el informe final determinó como factores desencadenantes <strong>la superficie no preparada para una operación segura</strong> y <strong>la reducción repentina de visibilidad por la nube de polvo (brownout)</strong>, entre otros. La prensa que difundió el informe en 2015 citó la desorientación del piloto y una «inadecuada planificación e iniciación del vuelo en un área no debidamente preparada». Como factores de riesgo no contribuyentes se identificó la ausencia de Manual de Operaciones, de SMS y de procedimientos estandarizados (SOP), que la norma de entonces no exigía para ese tipo de operación.</p>`,
      actions: `<ul><li>RSO AE-781-15 y AE-1411-15 a la ANAC: exigencias para las operaciones de las direcciones provinciales y estudiar una normativa específica para ellas (capacitación, documentación, organización). Se reiteraron tras otros sucesos de aeronaves públicas (LQ-CFI, LQ-CGK, LQ-FJQ) y, según la JST, en 2024 la normativa seguía sin cambios.</li></ul>`,
      lesson: `<p>El brownout también ocurre <strong>en el despegue</strong>, y el peligro no es solo el suelo: con la visual perdida, cualquier obstáculo cercano (cables, árboles, torres) pasa a ser invisible. Preparar el sitio y planificar la salida es tan importante como planificar la llegada.</p>`,
      note: "No se pudo descargar el informe final desde este entorno; la descripción se basa en el resumen oficial incluido en el informe del LQ-FKA (JST, 2024), en Wikipedia y en la prensa de San Juan. Conviene leer el informe original antes de usarlo en una evaluación formal.",
      src: `${a("https://so.jst.gob.ar/static/informes/AE/2023/111323-135571047/ISO-135571047-23.pdf", "JST, informe LQ-FKA, «Antecedentes» (PDF)")} · ${a("https://es.wikipedia.org/wiki/Accidente_del_Bell-407_de_San_Juan", "Wikipedia: Accidente del Bell-407 de San Juan")} · ${a("https://www.diariodecuyo.com.ar/noticias/el-informe-final-de-la-caida-del-helicoptero-le-apunta-al-piloto-604905.html", "Diario de Cuyo, 20/03/2015")}`
    },
    {
      id: "lqzpr", match: [/LQ-ZPR/],
      title: "LQ-ZPR — Bell 407, Fortín Belgrano, Chaco (21/07/2021)",
      when: "21 de julio de 2021, 16:30 UTC. Fortín Belgrano (Chaco), elevación 646 ft.",
      aircraft: "Bell 407, matrícula pública LQ-ZPR. Dirección de Aeronáutica del Chaco (propietario: Gobierno del Chaco).",
      flight: "Traslado de personal desde Fuerte Esperanza; 1,5 h de vuelo; VMC.",
      outcome: "6 ocupantes (2 tripulantes, 4 pasajeros), sin lesionados. Daño leve: patín izquierdo. Clasificado como <strong>incidente</strong>.",
      inv: `JST, Informe Básico de Incidente, expediente 72510988/21. ${a("https://so.jst.gob.ar/static/informes/AE/2021/072121-72510988/IB-72510988-21.pdf", "Informe (PDF)")}`,
      what: `<p>En la fase de aterrizaje, el polvo levantado por el rotor redujo la visibilidad, el piloto perdió de vista el suelo y el aterrizaje fue duro (reseña del informe básico). El boletín de la JST cita que el piloto tenía más de 2200 h de vuelo.</p>`,
      findings: `<p>La JST lo trató como <strong>incidente simple</strong> (MAPRIAAC 5.2.7) y archivó las actuaciones en septiembre de 2021 sin investigación de fondo, porque consideró que las lecciones esperables no tendrían impacto en la mejora de la seguridad operacional. No hay conclusiones ni recomendaciones propias de este suceso.</p>`,
      actions: "",
      lesson: `<p>Que un evento sea “menor” no lo hace irrelevante: es el mismo mecanismo que en LQ-FKA y LQ-BHT, con un piloto muy experimentado, y solo la suerte decidió que terminara en un patín dañado. Por eso el boletín lo usa como ejemplo, y por eso estos eventos deben reportarse en el SMS del operador.</p>`,
      note: "El mismo helicóptero tuvo otro suceso investigado por la JST (choque con un ave cerca de Las Garcitas, 01/08/2019), sin relación con el DVE.",
      src: `${a("https://so.jst.gob.ar/static/informes/AE/2021/072121-72510988/IB-72510988-21.pdf", "JST, Informe Básico 72510988/21 (PDF)")} · JST (2026), Boletín DVE, §1.`
    },
    // ---------------- Brownout / whiteout en aterrizaje ----------------
    {
      id: "cibecue", match: [/Cibecue/],
      title: "Cibecue, Arizona — AS350B3 HEMS N5226R (26/06/2004)",
      when: "26 de junio de 2004, alrededor de las 4:30 (hora de Arizona). Campo de béisbol de tierra usado como zona de aterrizaje improvisada, Cibecue, Arizona (EE. UU.).",
      aircraft: "Eurocopter AS350B3, N5226R. Native American Air Ambulance Inc. (Mesa, Arizona).",
      flight: "Ambulancia aérea (HEMS): aterrizaje para recoger a un paciente.",
      outcome: "3 ocupantes (piloto y 2 tripulantes médicos), sin lesionados. Daños sustanciales (botalón de cola).",
      inv: "NTSB, expediente LAX04LA285 (informe breve con causa probable). Buscar el número en " + a("https://data.ntsb.gov/carol-main-public/basic-search", "NTSB CAROL") + ".",
      what: `<p>El piloto había aterrizado en el mismo campo días antes y esperaba tierra suelta; hizo un briefing con la tripulación médica y eligió un sector con césped. Al desacelerar cerca de 3 ft se formó la nube de polvo y se perdió toda referencia. El helicóptero tocó con un impacto «firme» sobre el patín derecho y luego el izquierdo; el tripulante médico percibió que el descenso era más rápido de lo normal. El operador no informó fallas mecánicas previas.</p>`,
      findings: `<p><strong>Causa probable (NTSB):</strong> el piloto no mantuvo un régimen de descenso adecuado en la aproximación y calculó mal el enderezamiento (flare), lo que produjo un aterrizaje duro. <strong>Factor contribuyente:</strong> las condiciones de brownout por la nube de polvo, que ocultaron la altura de la aeronave sobre el suelo.</p>`,
      actions: "",
      lesson: `<p>La anticipación (sitio conocido, briefing, sector con pasto) no impidió la nube. Lo que faltó fue una técnica y un plan para el momento en que la nube aparece: régimen de descenso controlado, referencias elegidas de antemano y criterio de aborto.</p>`,
      note: "Los datos provienen del resumen del expediente NTSB publicado en bases de datos de accidentes; el texto completo se consulta en CAROL con el número LAX04LA285.",
      src: `${a("https://www.aircraftone.com/aircraft/accidents/20040917x01456.asp", "Resumen del expediente NTSB LAX04LA285")} · FSF, «Blind» (AeroSafety World, 2006).`
    },
    {
      id: "bigtrout", match: [/Big Trout/],
      title: "Big Trout Lake, Ontario — Beechcraft A100 C-GYQT (21/02/1995)",
      when: "21 de febrero de 1995, 12:48 (hora local). Superficie helada del lago Big Trout, unos 3 NM al noroeste del aeropuerto (Ontario, Canadá).",
      aircraft: "Beechcraft A100 King Air (avión bimotor), C-GYQT. Bearskin Lake Air Services Ltd.",
      flight: "Vuelo regular de pasajeros Sioux Lookout–Big Trout Lake, VFR, en aproximación visual a la pista 14.",
      outcome: "11 ocupantes (2 tripulantes, 9 pasajeros), sin fallecidos; 9 heridos graves (los 2 tripulantes y 7 pasajeros). Aeronave destruida (daño más allá de reparación).",
      inv: `TSB de Canadá, informe A95C0026. ${a("https://tsb-bst.gc.ca/eng/rapports-reports/aviation/1995/a95c0026/a95c0026.html", "tsb-bst.gc.ca (A95C0026)")}`,
      what: `<p>Con nevadas y visibilidad que bajó a cerca de una milla, la tripulación descendió a unos 150–300 ft sobre un lago amplio y cubierto de nieve. El comandante, preocupado por la visibilidad, bajó la vista a la carpeta de aproximación; al levantarla vio el altímetro pasando 1000 ft y avisó «cuidado con la altura». El avión golpeó el hielo, rebotó y terminó unos 3/4 de milla más adelante. El radioaltímetro estaba inoperativo, el avión no tenía GPWS y la elevación del aeropuerto publicada en el Canada Flight Supplement estaba 39 ft por debajo de la real.</p>`,
      findings: `<p><strong>Causa (TSB):</strong> mientras maniobraban para aterrizar con visibilidad reducida, la carga de trabajo de la tripulación hizo que omitieran o descartaran sin advertirlo información crítica de los altímetros. <strong>Factores contribuyentes:</strong> las condiciones de whiteout y la decisión de volar una aproximación visual a baja altura.</p>`,
      actions: `<ul><li>Se corrigió la elevación publicada del aeropuerto (777 ft).</li><li>Propuesta de subir el mínimo de visibilidad VFR en espacio no controlado por debajo de 1000 ft AGL.</li><li>Recomendaciones sobre GPWS (A95-10), botiquines, equipos de supervivencia y ELT (A96-08).</li></ul>`,
      lesson: `<p>El whiteout sobre nieve o hielo borra la percepción de altura aunque haya “visual”. No es exclusivo del helicóptero: cuando las claves externas son pobres, el instrumento (radioaltímetro, altímetro, variómetro) tiene que seguir mandando en el scan.</p>`,
      src: `${a("https://tsb-bst.gc.ca/eng/rapports-reports/aviation/1995/a95c0026/a95c0026.html", "TSB, Aviation Investigation Report A95C0026")}`
    },
    // ---------------- IIMC y desorientación espacial ----------------
    {
      id: "n72ex", match: [/N72EX/, /Calabasas/, /S-76B/],
      title: "Calabasas, California — Sikorsky S-76B N72EX (26/01/2020)",
      when: "26 de enero de 2020, 09:46 (hora del Pacífico). Ladera de colinas junto a la autopista US 101, Calabasas, California (EE. UU.).",
      aircraft: "Sikorsky S-76B, N72EX. Island Express Helicopters Inc.",
      flight: "Vuelo a demanda (Parte 135), VFR, de John Wayne/Orange County a Camarillo, con niebla y nubes bajas en la ruta. Un solo piloto.",
      outcome: "9 ocupantes (piloto y 8 pasajeros), todos fallecidos. Aeronave destruida.",
      inv: `NTSB, informe AAR-21/01 (investigación DCA20MA059). ${a("https://www.ntsb.gov/investigations/AccidentReports/Reports/AAR2101.pdf", "NTSB/AAR-21/01 (PDF)")}`,
      what: `<p>Volando hacia el oeste a unos 1370 ft MSL sobre la US 101, con nubes bajas, el piloto anunció que subía para quedar «por encima de las capas». Ascendió a unos 1500 ft/min iniciando un viraje suave a la izquierda que se cerró unos 36 s después; llegó a unos 2370 ft MSL y entró en un descenso rápido en viraje a la izquierda. Un testigo vio salir el helicóptero por la base de las nubes, inclinado, uno o dos segundos antes del impacto. El piloto percibía que seguía subiendo cuando en realidad descendía (ilusión somatogravitatoria).</p>`,
      findings: `<p><strong>Causa probable (NTSB):</strong> la decisión del piloto de continuar el vuelo VFR hacia condiciones meteorológicas de vuelo por instrumentos, que lo llevó a una desorientación espacial y a la pérdida de control. <strong>Contribuyeron:</strong> la probable presión autoimpuesta del piloto y el sesgo de continuación del plan, y la revisión y supervisión inadecuadas de los procesos de gestión de la seguridad por parte del operador.</p>`,
      actions: `<ul><li>7 recomendaciones: 4 nuevas (FAA y operador: SMS, revisión de procesos de seguridad, entrenamiento en desorientación espacial y en el uso del piloto automático) y 3 reiteradas (entre ellas registradores de vuelo y simuladores).</li><li>Tras el accidente, el USHST difundió material sobre IIMC y la FAA lo incorporó a su archivo de «lecciones aprendidas».</li></ul>`,
      lesson: `<p>Un piloto con experiencia, en un helicóptero bimotor con piloto automático, igual quedó atrapado: la decisión crítica fue seguir VFR con nubes bajas. Evitar el IMC vale más que la mejor recuperación, y el piloto automático hay que saber usarlo antes de necesitarlo.</p>`,
      src: `${a("https://www.ntsb.gov/investigations/pages/DCA20MA059.aspx", "NTSB, página de la investigación DCA20MA059")} · ${a("https://www.faa.gov/lessons_learned/rotorcraft/accidents/N72EX", "FAA Lessons Learned: N72EX")}`
    },
    {
      id: "zaleski", match: [/Zaleski/, /N191SF/],
      title: "Zaleski, Ohio — Bell 407 HEMS N191SF (29/01/2019)",
      when: "29 de enero de 2019, de madrugada. Zona boscosa cerca de Zaleski, Ohio (EE. UU.).",
      aircraft: "Bell 407, N191SF. Survival Flight Inc.",
      flight: "Ambulancia aérea (Parte 135, VFR) en vuelo de posicionamiento para un traslado entre hospitales. Helicóptero certificado solo para VFR.",
      outcome: "3 ocupantes (piloto, enfermera y paramédico de vuelo), todos fallecidos. Aeronave destruida.",
      inv: `NTSB, informe AAR-20/01 (investigación CEN19FA072), aprobado el 19/05/2020. ${a("https://data.ntsb.gov/investigations/AccidentReports/Reports/AAR2001.pdf", "NTSB/AAR-20/01 (PDF)")}`,
      what: `<p>El helicóptero atravesó, a 900–1700 ft sobre el terreno, la primera de dos bandas de nieve. Al entrar en la segunda, el piloto inició un viraje de 180° a la izquierda, probablemente para volver hacia mejor visibilidad; por razones no determinadas no mantuvo la altitud y chocó contra árboles y luego el terreno. Otros dos operadores habían rechazado ese mismo traslado por el tiempo.</p>`,
      findings: `<p><strong>Causa probable (NTSB):</strong> la gestión inadecuada de la seguridad por parte del operador, que permitió que el piloto despegara sin una evaluación meteorológica previa completa y encontrara IMC en la ruta. <strong>Contribuyeron:</strong> la práctica normalizada de omitir el análisis de riesgo previo al vuelo (cultura de seguridad deficiente) y la supervisión inadecuada de la FAA, junto con la falta de exigencia de SMS para operadores de ambulancia aérea.</p>`,
      actions: `<ul><li>14 recomendaciones nuevas (FAA, Servicio Meteorológico Nacional y operador), incluida la de exigir SMS a todos los operadores Parte 135, y 4 reiteradas.</li></ul>`,
      lesson: `<p>La planilla de riesgo y la consulta meteorológica son barreras solo si se usan de verdad. Cuando otro operador rechazó el vuelo por el tiempo, ese dato tiene que llegar al piloto. La herramienta meteorológica ayuda, pero la decisión con margen sigue siendo humana.</p>`,
      src: `${a("https://www.ntsb.gov/investigations/pages/CEN19FA072.aspx", "NTSB, página de la investigación CEN19FA072")} · ${a("https://www.ntsb.gov/news/press-releases/pages/nr20200519.aspx", "NTSB, comunicado del 19/05/2020")}`
    },
    {
      id: "alaska", match: [/Alaska/, /N911AA/, /Talkeetna/],
      title: "Talkeetna, Alaska — AS350 B3 N911AA del Departamento de Seguridad Pública (30/03/2013)",
      when: "30 de marzo de 2013, alrededor de las 23:20 (hora de Alaska). Cerca de Talkeetna, Alaska (EE. UU.).",
      aircraft: "Eurocopter AS350 B3, N911AA. Alaska Department of Public Safety (DPS), aeronave pública.",
      flight: "Búsqueda y rescate nocturno de un motonieve varado; vuelo de regreso con el rescatado a bordo. Un piloto, con NVG.",
      outcome: "3 ocupantes (piloto, un trooper como observador y el rescatado), todos fallecidos. Aeronave destruida por impacto e incendio.",
      inv: `NTSB, informe AAR-14/03 (investigación ANC13GA036), aprobado el 05/11/2014. ${a("https://www.ntsb.gov/investigations/AccidentReports/Reports/AAR1403.pdf", "NTSB/AAR-14/03 (PDF)")}`,
      what: `<p>Tras recoger al motonieve en un estanque helado, el helicóptero despegó hacia Talkeetna de noche, con nevada y visibilidad que empeoraba. A los pocos minutos inició un ascenso y viraje rápido a la izquierda con muy poca velocidad; el video de a bordo mostró que el piloto «cageó» (bloqueó) el horizonte artificial durante un viraje. Siguieron virajes, ascensos y descensos erráticos hasta el impacto, unos 3 NM al sur del punto de despegue. El piloto tenía poca experiencia de vuelo por instrumentos y el helicóptero no estaba equipado ni certificado para IFR.</p>`,
      findings: `<p><strong>Causa probable (NTSB):</strong> la decisión del piloto de continuar el vuelo VFR hacia condiciones instrumentales que empeoraban, lo que llevó a una desorientación espacial y a la pérdida de control, y la <strong>cultura punitiva y la gestión inadecuada de la seguridad</strong> del DPS. <strong>Contribuyó:</strong> la motivación excepcionalmente alta del piloto para completar misiones de rescate, que aumentó su tolerancia al riesgo.</p>`,
      actions: `<ul><li>10 recomendaciones: programas de evaluación del riesgo de vuelo, procedimientos formales de despacho y seguimiento, entrenamiento con NVG y SMS completos con responsabilidad de la conducción, dirigidas al DPS y a otros estados.</li></ul>`,
      lesson: `<p>La presión no siempre viene de afuera: la vocación de rescate puede empujar a aceptar condiciones que en otro vuelo se rechazarían. Una organización que castiga los reportes o que no tiene despacho ni seguimiento deja al piloto solo con esa decisión.</p>`,
      note: "Versiones anteriores del curso fechaban este accidente en 2009; la fecha correcta según el NTSB es el 30 de marzo de 2013.",
      src: `${a("https://www.ntsb.gov/investigations/Pages/ANC13GA036.aspx", "NTSB, página de la investigación ANC13GA036")} · ${a("https://flightsafety.org/asw-article/punitive-culture/", "FSF, «Punitive Culture» (AeroSafety World)")}`
    },
    // ---------------- Otros casos DVE ----------------
    {
      id: "s92", match: [/S-92/, /\bS92\b/, /Halifax/, /A19A0055/],
      title: "Sable Island (Nueva Escocia) — Sikorsky S-92A C-GICB, aproximación a la plataforma Thebaud (24/07/2019)",
      when: "24 de julio de 2019, 11:54 (hora del Atlántico). Mar abierto junto a la plataforma Thebaud Central Facility, al sudoeste de Sable Island, unos 290 km al ESE de Halifax (Canadá).",
      aircraft: "Sikorsky S-92A, C-GICB. Canadian Helicopters Offshore (CHO).",
      flight: "Transporte offshore desde Halifax/Stanfield, dos pilotos.",
      outcome: "13 ocupantes (2 pilotos, 11 pasajeros), sin lesionados. Sobretorque de motores de hasta 146 %. Clasificado como incidente.",
      inv: `TSB de Canadá, informe A19A0055 (publicado el 27/04/2021). ${a("https://www.tsb.gc.ca/eng/rapports-reports/aviation/2019/a19a0055/a19a0055.html", "tsb.gc.ca (A19A0055)")}`,
      what: `<p>Dos aproximaciones por instrumentos a la plataforma fracasaron por techo bajo y mala visibilidad. Al ver la plataforma por encima de una capa de niebla, la tripulación inició una aproximación visual no estándar. Se desarrolló un alto régimen de descenso con muy poca velocidad; el helicóptero entró en <strong>anillo de vórtice durante unos 5 a 9 segundos</strong> tras subir el colectivo, y la tripulación recuperó a unos <strong>13 ft sobre el agua</strong>, dentro de la niebla. Hubo un segundo descenso inadvertido en el ascenso volado a mano, también corregido, y regresaron a Halifax.</p>`,
      findings: `<ul><li>El helicóptero entró en un estado de baja energía en la aproximación visual y la tripulación, concentrada en la cubierta en un entorno visual degradado, no lo detectó.</li>
<li>Influyeron la presión de tiempo y la experiencia previa de la tripulación volando juntos.</li>
<li>Volar la aproximación en DVE manteniendo presionado el botón de liberación del trim del cíclico redujo la eficacia del sistema de control automático y aumentó la carga de trabajo.</li>
<li>Los SOP del operador no incluían el estado de energía en los criterios de aproximación estabilizada ni exigían verificaciones verbales en puntos de control.</li>
<li>El EGPWS no alertó: tiene un vacío de cobertura con tren abajo y menos de 50 kt, y el modo 1 estaba inhibido en el S-92A.</li></ul>`,
      actions: `<ul><li>Honeywell emitió un boletín de servicio del EGPWS (marzo de 2020) y Sikorsky previó habilitar el modo 1.</li><li>El TSB reiteró su recomendación A16-10 de exigir sistemas de alerta de terreno (HTAWS) en helicópteros comerciales.</li></ul>`,
      lesson: `<p>En DVE, el control de la energía (velocidad, régimen de descenso, potencia) se pierde sin que nadie lo note si los dos pilotos miran afuera. Puertas de estabilización con anuncios verbales y el uso correcto de la automatización son las barreras.</p>`,
      note: "El curso lo menciona como «S-92 de Halifax»: el helicóptero salió de Halifax, pero el evento ocurrió junto a Sable Island. Fue un incidente, no un accidente.",
      src: `${a("https://www.tsb.gc.ca/eng/rapports-reports/aviation/2019/a19a0055/a19a0055.html", "TSB, informe A19A0055")} · ${a("https://skybrary.aero/accidents-and-incidents/s92-vicinity-offshore-platform-east-southeast-halifax-canada-2019", "SKYbrary, ficha del evento")}`
    },
    {
      id: "rusia", match: [/Rusia/, /RA-04037/, /río helado/],
      title: "Kedrovyy, Rusia — AS350B3 RA-04037 (29/11/2015)",
      when: "29 de noviembre de 2015, 12:28 (hora local). Cerca de Kedrovyy, Distrito Autónomo de Janti-Mansi (Rusia), sobre un río helado.",
      aircraft: "Eurocopter AS350B3, RA-04037. Operador SKOL, contratado por la petrolera RITEK.",
      flight: "Vuelo de servicio a la industria petrolera, VFR, en ruta.",
      outcome: "4 ocupantes, todos fallecidos. Aeronave destruida.",
      inv: `MAK (Comité Interestatal de Aviación), investigación finalizada. ${a("https://mak-iac.org/en/rassledovaniya/as-350-ra-04037-29-11-2015/", "mak-iac.org (RA-04037)")}`,
      what: `<p>Con mala visibilidad y whiteout sobre terreno cubierto de nieve y hielo, el helicóptero entró en un descenso con inclinación no controlado y chocó contra la superficie helada de un río.</p>`,
      findings: `<p><strong>Causa (MAK):</strong> el comandante perdió la orientación espacial con mala visibilidad y whiteout sobre el terreno nevado y helado. <strong>Factor contribuyente:</strong> el vuelo VFR se hizo a una altura inferior a la mínima de seguridad.</p>`,
      actions: "",
      lesson: `<p>No hace falta nube de rotor para perder las referencias: un río helado bajo un cielo blanco no da horizonte ni textura. Volar bajo para “mantener la visual” reduce justamente el margen para recuperar con instrumentos.</p>`,
      note: "Datos tomados del resumen del MAK publicado en Aviation Safety Network y de la ficha de SKYbrary citada en el curso; el informe final del MAK está en ruso.",
      src: `${a("https://mak-iac.org/en/rassledovaniya/as-350-ra-04037-29-11-2015/", "MAK, página de la investigación")} · ${a("https://aviation-safety.net/wikibase/181815", "Aviation Safety Network, registro 181815")}`
    },
    {
      id: "pinera", match: [/Pi\u00f1era/, /Lago Ranco|lago Ranco/, /CC-PHP/],
      title: "Lago Ranco, Chile — Robinson R44 II CC-PHP (06/02/2024)",
      when: "6 de febrero de 2024, 14:57 (hora local). Lago Ranco, Región de Los Ríos (Chile), a unos 172 m del punto de despegue.",
      aircraft: "Robinson R44 II, CC-PHP (2007), operación privada; matrícula a nombre de Transportes Ícaro S.A.",
      flight: "Vuelo privado VFR de regreso desde una propiedad en Ilihue (orilla sur del lago) hacia Coique (Futrono). Piloto: el expresidente Sebastián Piñera, piloto privado de helicóptero con unas 569 h, todas en el tipo.",
      outcome: "4 ocupantes: el piloto murió ahogado; los 3 pasajeros salieron a nado y fueron rescatados por botes. El helicóptero se hundió.",
      inv: "DGAC de Chile (Departamento de Prevención de Accidentes), Informe final de investigación de accidente de aviación N.° 2047-24 (cerrado el 17/06/2025, difundido el 10/10/2025).",
      what: `<p>Había llovizna y la ropa de los ocupantes estaba húmeda al subir. El primer intento de arranque falló y el segundo funcionó unos 5 minutos después. En el estacionario el parabrisas se empañó; el piloto dijo que volaría cerca de la costa para tener mejor visibilidad. Tras un viraje de 180° y el ascenso inicial, las referencias visuales se degradaron y el helicóptero inició un descenso que el piloto no percibió, hasta impactar el agua. Las ventilaciones laterales estaban cerradas.</p>`,
      findings: `<p><strong>Causa (DGAC):</strong> pérdida inadvertida de referencias visuales desde el interior de la cabina por un empañamiento súbito del parabrisas (<em>flash fogging</em>) durante el ascenso inicial, que llevó a un descenso inadvertido hasta el lago. La DGAC lo clasificó como vuelo controlado contra el terreno (CFIT) y, según la prensa, describe una desorientación espacial de tipo I (no reconocida).</p>
<p>Factores señalados: el contraste de temperatura y humedad dentro de la cabina (ocupantes mojados, llovizna), las ventilaciones laterales cerradas, que favorecieron la condensación, y el vuelo visual en condiciones marginales. No se encontraron fallas mecánicas ni estructurales; el examen toxicológico fue negativo. La DGAC consideró que la meteorología era apta para el vuelo visual.</p>`,
      actions: `<ul><li>Recomendación: reforzar la instrucción de los pilotos privados en el uso de la ventilación y la calefacción de cabina para prevenir la condensación, y en la toma de decisiones en vuelo visual con condiciones marginales.</li></ul>`,
      lesson: `<p>El DVE puede generarse dentro de la cabina: un parabrisas empañado elimina las referencias tan rápido como una nube de polvo, aunque afuera haya buen tiempo. Si la visibilidad se degrada en el estacionario, la decisión segura es aterrizar y desempañar (ventilación, calefacción o desempañador según el RFM), no despegar para buscar visual. Si ya se está en vuelo, se aplica la misma regla que en el IIMC: instrumentos, actitud y potencia de ascenso.</p>`,
      note: "No se encontró el informe en el sitio de la DGAC; la ficha se basa en la cobertura del informe final hecha por BioBioChile, Emol y La Tercera (10/10/2025).",
      src: `${a("https://www.biobiochile.cl/noticias/nacional/chile/2025/10/10/dgac-confirma-que-pinera-murio-tras-empanamiento-interno-de-su-helicoptero.shtml", "BioBioChile, 10/10/2025")} · ${a("https://www.emol.com/noticias/Nacional/2025/10/10/1180092/accidente-lago-ranco-pinera-informe.html", "Emol, 10/10/2025")} · ${a("https://www.latercera.com/nacional/noticia/flash-flogging-informe-final-de-la-dgac-concluye-que-helicoptero-de-pinera-choco-por-falta-de-visibilidad-en-la-cabina/", "La Tercera, 10/10/2025")}`
    },
    // ---------------- Offshore, Mar del Norte (AAIB) ----------------
    {
      id: "gbhyb", match: [/G-BHYB/],
      title: "Plataforma Fulmar, Mar del Norte — Sikorsky S-76A G-BHYB (09/12/1987)",
      when: "9 de diciembre de 1987, alrededor de las 18:43 (noche). Aproximación a la plataforma Fulmar A, Mar del Norte central.",
      aircraft: "Sikorsky S-76A, G-BHYB. British International Helicopters.",
      flight: "Cuarto tramo de una lanzadera nocturna entre las plataformas Auk A y Fulmar A (unas 6,4 NM); dos pilotos comandantes.",
      outcome: "10 ocupantes (2 pilotos, 8 pasajeros), sin lesionados. El helicóptero tocó el agua y volvió a volar; aterrizó en la plataforma sin daño estructural. Incidente grave.",
      inv: "AAIB del Reino Unido, informe 5/1988.",
      what: `<p>A un cuarto de milla de la plataforma el helicóptero perdió toda la velocidad y entró en un descenso pronunciado. Sonaron las alertas del radioaltímetro («100 FEET», «CHECK HEIGHT») pero la tripulación dijo no haberlas oído. El copiloto aplicó mucha potencia en el último momento (las rpm del rotor bajaron a cerca del 79 %) y el helicóptero tocó el agua casi verticalmente; luego despegó y el comandante aterrizó normalmente en Fulmar. El comandante declaró haberse sentido «desorientado» e «hipnotizado» y ver dos plataformas; se reportaron ráfagas descendentes de la antorcha y deslumbramiento.</p>`,
      findings: `<ul><li>El comandante sufrió una incapacitación temporal (desorientación).</li><li>La reacción del copiloto se demoró por un monitoreo inadecuado y por la dificultad de evaluar la situación.</li><li>El manual de operaciones no tenía procedimientos para el uso del alerta de altura en aproximaciones visuales, y el alerta estaba ajustado por debajo de la altura de la cubierta, por lo que no avisó a tiempo.</li><li>El helicóptero se operaba «de una manera muy poco diferente a una operación monopiloto»; las trayectorias de aproximación no estaban estandarizadas.</li></ul>`,
      actions: `<ul><li>Se recomendó revisar la operación con dos pilotos y la instalación de registradores (el helicóptero no tenía registrador de datos).</li></ul>`,
      lesson: `<p>Dos pilotos no son una tripulación si el que no vuela no monitorea. Los alertas tienen que estar ajustados para el perfil real de la aproximación y la tripulación tiene que saber qué hacer cuando suenan.</p>`,
      note: "No se encontró el informe 5/1988 en línea; la ficha se basa en el análisis de Aerossurance, que lo resume y cita.",
      src: `${a("https://aerossurance.com/helicopters/s76a-night-approach-loci/", "Aerossurance, análisis del G-BHYB")}`
    },
    {
      id: "gblun", match: [/G-BLUN/, /Morecambe/],
      title: "North Morecambe, Mar de Irlanda — SA365N G-BLUN (27/12/2006)",
      when: "27 de diciembre de 2006, de noche. Junto a la plataforma North Morecambe, bahía de Morecambe (Reino Unido).",
      aircraft: "Aérospatiale SA365N Dauphin, G-BLUN. CHC Scotia Ltd.",
      flight: "Lanzadera regular de ocho tramos desde Blackpool; tercer tramo, aproximación nocturna con mal tiempo.",
      outcome: "7 ocupantes (2 pilotos, 5 pasajeros), todos fallecidos. La aeronave se destruyó al impactar el mar.",
      inv: `AAIB del Reino Unido, informe 7/2008. ${a("https://assets.publishing.service.gov.uk/media/5422ebc6ed915d13740000b7/Summary_AAR_7-2008__Aerospatiale_SA365N__G-BLUN_11-08.pdf", "Resumen del informe (PDF)")}`,
      what: `<p>En la aproximación nocturna a la plataforma, con llovizna y sin horizonte, el copiloto (piloto a los mandos) perdió el control y pidió ayuda al comandante; el traspaso de mandos fue impreciso y el comandante tomó el control unos cuatro segundos después del pedido. El helicóptero pasó la plataforma e impactó el mar. Las lanchas del buque de guardia llegaron 16 minutos después.</p>`,
      findings: `<p>Factores contribuyentes (AAIB):</p><ul><li>El copiloto perdió el control en una aproximación nocturna con mal tiempo; el traspaso de mandos no fue preciso.</li><li>El perfil de aproximación indica que el copiloto tuvo dificultad para juzgar el ángulo de descenso, probablemente por las claves visuales limitadas: no daban la información necesaria para percibir normalmente la distancia.</li><li>Había un dispositivo de entrenamiento sintético adecuado para el SA365N y no se usaba.</li></ul>`,
      actions: `<ul><li>6 recomendaciones, entre ellas que los observadores meteorológicos de las plataformas estén entrenados y equipados para medir techo y visibilidad (2008-037). El caso impulsó además el estudio de la UK CAA sobre HTAWS offshore.</li></ul>`,
      lesson: `<p>De noche sobre el mar las claves visuales engañan sobre la distancia y el ángulo. El PM tiene que anunciar altura, distancia y régimen, y el traspaso de mandos debe ser inmediato y explícito.</p>`,
      src: `${a("https://assets.publishing.service.gov.uk/media/5422ebc6ed915d13740000b7/Summary_AAR_7-2008__Aerospatiale_SA365N__G-BLUN_11-08.pdf", "AAIB, resumen del informe 7/2008")} · ${a("https://aerossurance.com/helicopters/29s-to-impact-fatal-night-offshore-approach/", "Aerossurance, «29 Seconds to Impact»")}`
    },
    {
      id: "gredu", match: [/G-REDU/, /ETAP/],
      title: "Plataforma ETAP, Mar del Norte — EC225 LP G-REDU (18/02/2009)",
      when: "18 de febrero de 2009, 18:35 (noche). Junto a la plataforma Central Production Facility del ETAP, Mar del Norte.",
      aircraft: "Eurocopter EC225 LP Super Puma, G-REDU. Bond Offshore Helicopters.",
      flight: "Vuelo regular de tres tramos desde Aberdeen; primera llegada a la plataforma, de noche.",
      outcome: "18 ocupantes, todos sobrevivieron: el helicóptero quedó a flote con los flotadores inflados y todos evacuaron a balsas y fueron rescatados.",
      inv: `AAIB del Reino Unido, informe 1/2011. ${a("https://www.gov.uk/aaib-reports/report-on-the-accident-to-eurocopter-ec225-lp-super-puma-g-redu-near-the-eastern-trough-area-project-etap-central-production-facility-platform-in-the-north-sea-on-18-february-2009", "gov.uk/aaib-reports (G-REDU)")}`,
      what: `<p>El tiempo empeoró después del despegue. En una aproximación visual nocturna, con niebla o nubes bajas, el helicóptero descendió y tocó el mar sin que ninguno de los dos pilotos advirtiera que iba hacia el agua.</p>`,
      findings: `<p>Factores causales (AAIB):</p><ul><li>La percepción de la tripulación sobre la posición y la actitud del helicóptero respecto de la plataforma en la aproximación final era errónea; probablemente por ilusiones visuales y por concentrarse en la plataforma en lugar de los instrumentos.</li><li>La aproximación se hizo con visibilidad reducida, que debilitó las claves de iluminación de la plataforma y aumentó las ilusiones.</li><li>Las dos alertas de altura del radioaltímetro no sonaron (una por falla del TAWS, desconocida por la tripulación; la otra con el audio suspendido).</li></ul>
<p>Contribuyeron la falta de un perfil de aproximación visual nocturna con alturas mínimas y criterios de estabilización, y un posible reflejo de la plataforma en el mar.</p>`,
      actions: `<ul><li>27 recomendaciones. Derivaron en aproximaciones con modos superiores acoplados, procedimientos ARA o por compuerta visual, iluminación de cubierta «círculo y H» y mejoras del HTAWS.</li></ul>`,
      lesson: `<p>De noche y con niebla, “ver la plataforma” no es tener referencias: no hay horizonte ni textura del mar. Perfil estándar con alturas mínimas, automatización acoplada y alertas operativas son las barreras.</p>`,
      src: `${a("https://www.gov.uk/aaib-reports/report-on-the-accident-to-eurocopter-ec225-lp-super-puma-g-redu-near-the-eastern-trough-area-project-etap-central-production-facility-platform-in-the-north-sea-on-18-february-2009", "AAIB, informe 1/2011")} · ${a("https://aerossurance.com/helicopters/night-offshore-helicopter-approach-water-impact/", "Aerossurance, análisis del G-REDU")}`
    }
  ];
  window.ACC = ACC;

  const intro = `<p>Este capítulo describe los accidentes e incidentes que se mencionan en el módulo: qué pasó, qué concluyó la investigación oficial y qué medidas siguieron. Los resúmenes se prepararon en diciembre de 2026 a partir de los informes de los organismos de investigación (JST, NTSB, TSB, AAIB, MAK) o, cuando no se pudo acceder al informe, de fuentes secundarias, lo que se indica en cada ficha. Ante cualquier diferencia, vale el informe original.</p>
${H.info("Cómo leer las fichas", "<p>Las investigaciones de seguridad no buscan culpables: identifican factores para que no se repitan. Al leer cada caso, preguntate qué barrera habría cortado la cadena en tu operación y si esa barrera existe hoy en Modena.</p>")}`;

  const text = (m) => m.chapters.map((c) => c.title + " " + c.html).join(" ") + " " + (m.quiz || []).map((q) => q.q + " " + q.o.join(" ") + " " + (q.why || "")).join(" ");
  const cited = {}; // id de ficha -> módulos donde se cita (antes de agregar las fichas)
  COURSE.modules.forEach((m) => {
    const t = text(m);
    const hits = ACC.filter((f) => f.match.some((r) => r.test(t)));
    hits.forEach((f) => (cited[f.id] = cited[f.id] || []).push("M" + m.n));
    if (!hits.length) return;
    m.chapters.push({
      title: "Accidentes citados en este módulo: qué pasó y qué concluyó la investigación",
      html: intro + `<p><strong>Casos de este módulo:</strong> ${hits.map((f) => f.title.split(" — ")[0]).join(" · ")}.</p>` + hits.map(ficha).join("")
    });
  });

  const rows = ACC.map((f) => {
    const mods = (cited[f.id] || []).join(", ");
    return `<tr><td>${f.title}</td><td>${mods || "—"}</td></tr>`;
  }).join("");
  COURSE.addAnnex({
    title: "F. Accidentes citados en el curso",
    html: intro.replace("en el módulo", "a lo largo del curso") + `<table><tr><th>Caso</th><th>Módulos donde se cita</th></tr>${rows}</table>` + ACC.map(ficha).join("")
  });
})();
