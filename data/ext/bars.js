// Ampliación BARS (Flight Safety Foundation) y operación de Modena HEMS.
// Archivo autónomo: agrega enlaces al catálogo, capítulos y preguntas a M13 y un capítulo «Conexión BARS» a otros módulos.
// Numeración de controles tomada de los textos públicos de FSF: BARS Implementation Guidelines v6 (nov. 2016)
// y BARS Offshore Helicopter Operations v3 (dic. 2016). Las versiones vigentes (BARS v11, OHO v6) se descargan
// desde FSF con registro y pueden renumerar o cambiar requisitos: verificar antes de usar en una auditoría.
(function () {
  Object.assign(L, {
    barsStds: ["FSF — The BAR Standards and Manuals (descargas oficiales)", "https://flightsafety.org/bars/the-bar-standards-and-manuals/", "Lista las versiones vigentes: BARS Contracted Aircraft Operations v11, Offshore Helicopter Operations v6, marco CBT para OHO y guías de implementación. Descarga con formulario."],
    barsBIG6: ["FSF — BARS Implementation Guidelines v6, nov. 2016 (PDF público)", "https://flightsafety.org/wp-content/uploads/2016/12/293-BIG-v6-WEB-FINAL.pdf", "Estándar base comentado: controles comunes 1.1–1.14, amenazas 2.0–13.0 (incluye 5.0 CFIT, 6.0 LOC-I, 11.0 Meteorología, 12.0 Evacuación médica)."],
    barsOHO2: ["FSF — BARS Offshore Helicopter Operations v2, mayo 2015 (PDF público)", "https://flightsafety.org/wp-content/uploads/2016/09/BARS-OHO-Version-2-May-2015-single.pdf", "Versión anterior del estándar offshore, útil para ver la evolución de los controles."],
    nqnSanitario: ["Noticias NQN (04/09/2023) — Se inauguró el servicio de transporte aéreo sanitario petrolero", "https://www.noticiasnqn.com.ar/noticias/2023/09/04/282263-se-inauguro-el-servicio-de-transporte-aereo-sanitario-petrolero", "Servicio operado por Modena para un consorcio de operadoras (YPF, PAE, Vista, Tecpetrol, Pluspetrol, Pampa Energía); diurno y VFR."]
  });

  const A = (k) => `<a href="${L[k][1]}" target="_blank" rel="noopener">${L[k][0].split(" — ")[0]}</a>`;
  const BASE = `<a href="${L.barsBIG6[1]}" target="_blank" rel="noopener">BARS v6</a>`;
  const OHO = `<a href="${L.barsOHO[1]}" target="_blank" rel="noopener">BARS OHO v3</a>`;
  const NOTA = H.info("Sobre la numeración", `<p>Los números de control corresponden a los textos públicos de FSF (${BASE}, nov. 2016; ${OHO}, dic. 2016). Las versiones vigentes (BARS v11 y OHO v6, ver ${A("barsStds")}) pueden renumerar o endurecer requisitos. Antes de una auditoría, Calidad debe cotejar contra la versión que exige cada contrato.</p>`);

  // ---------- M13: capítulos y preguntas nuevas ----------
  COURSE.extend("m13", {
    chapters: [
      {
        title: "BARS por dentro: estructura, versiones y auditoría",
        html: `
<p>BARS tiene cuatro elementos: un <strong>estándar basado en riesgo</strong>, un <strong>programa de auditoría</strong>, <strong>capacitación</strong> y <strong>análisis de datos</strong> (SKYbrary, ${A("skyBARS")}). FSF lo presenta como un estándar que «<em>supplement, but do not replace, existing national and international regulations</em>»: complementa y no reemplaza la regulación (${A("barsIntro")}, 2024). Todos sus estándares se construyen con el modelo <strong>Bowtie</strong>: para cada amenaza, controles que la previenen y defensas que mitigan las consecuencias.</p>
<h3>Familia de estándares (estado a diciembre de 2026)</h3>
<table>
<tr><th>Estándar</th><th>Versión vigente</th><th>Relevancia para DVE en Modena HEMS</th></tr>
<tr><td>BARS Contracted Aircraft Operations (estándar base)</td><td>v11 (la introducción de 2024 cita v10, mayo 2024)</td><td>Es el que suelen exigir las operadoras petroleras. Incluye la amenaza <strong>12.0 Evacuación médica</strong> (numeración v6)</td></tr>
<tr><td>Offshore Helicopter Operations (BARS OHO)</td><td>v6, con marco de entrenamiento basado en competencias (CBT) v2</td><td>Aplica a los vuelos de Modena a plataformas desde la Base Magallanes (ver los capítulos «Offshore»); además, OHO es el texto de BARS más detallado sobre <strong>noche, piloto automático, radioaltímetro, TAWS y medevac nocturno</strong>: sirve como buena práctica de referencia</td></tr>
<tr><td>Utility and Energy, Aerial Mustering, RPAS</td><td>v3, v4, v6</td><td>Fuera del alcance HEMS</td></tr>
</table>
<p class="meta">Fuente de versiones: ${A("barsStds")} (consultado en diciembre de 2026). Las operaciones con NVG, carga externa, izaje y medevac aparecen como categorías operativas dentro de los estándares, no como estándares separados.</p>
<h3>Cómo funciona la auditoría</h3>
<ul>
<li><strong>Anual</strong>, a cargo de auditores acreditados de una empresa de auditoría registrada; el operador la solicita y es dueño del informe, que puede compartir con varios clientes (SKYbrary).</li>
<li><strong>Modalidades</strong>: inicial (mínimo dos días y dos auditores), completa (<em>comprehensive</em>) y núcleo (<em>core</em>), según lo que pida cada empresa contratante (${A("barsIntro")}).</li>
<li><strong>Estado del informe</strong>: Ámbar (hallazgos abiertos dentro de plazo; exige causa raíz y plan de acción), Verde (todo cerrado a tiempo), Plata (dos años seguidos de auditoría completa), Oro (tres o más), Rojo (acciones vencidas o hallazgos de prioridad 1 abiertos).</li>
</ul>
${H.key("Idea fuerza para el piloto", "<p>Para BARS, cada técnica de DVE que se enseña en este curso es un <strong>control</strong>. Si no está escrita en el MO, entrenada y verificada, para el auditor no existe.</p>")}
${NOTA}`
      },
      {
        title: "Mapa de controles BARS aplicados al DVE",
        html: `
<p>La tabla vincula cada control del estándar base (${BASE}) y del estándar offshore (${OHO}) con su aplicación al DVE en Modena HEMS y con el módulo del curso donde se desarrolla. La columna «Qué pide» resume solo lo que se pudo leer en el texto público; donde dice <em>tema</em>, el texto detallado del requisito no se reproduce y debe consultarse en la versión vigente.</p>
<table>
<tr><th>Control</th><th>Qué pide (resumen)</th><th>Aplicación al DVE</th><th>Módulo</th></tr>
<tr><td>Base 1.2 — Calificación, experiencia y recencia</td><td>Requisitos del Apéndice 1 o el mínimo del regulador, el que sea más exigente; <strong>12 meses de experiencia en terreno similar</strong></td><td>Piloto nuevo en Patagonia (polvo, viento, altitud de densidad) o en CABA nocturno: experiencia o adaptación documentada antes de operar solo</td><td>M12</td></tr>
<tr><td>Base 1.3 — Chequeo y entrenamiento</td><td>Entrenamiento anual y <strong>dos chequeos de vuelo por año</strong>; chequeo en línea documentado antes de volar en una zona nueva con contrato de largo plazo</td><td>Incluir brownout, whiteout e IIMC en los chequeos semestrales; chequeo de línea al habilitar una base nueva</td><td>M12</td></tr>
<tr><td>Base 1.8 / 1.9 — Límites de vuelo y servicio</td><td>Tema de fatiga: p. ej., 8 h de vuelo diarias en monopiloto, jornada máxima de 14 h y 10 h de descanso tras 12 h de servicio</td><td>La fatiga degrada la percepción y la transición a instrumentos; vigilar las guardias largas y los crepúsculos</td><td>M1, M4</td></tr>
<tr><td>Base 1.11 — SMS del operador</td><td>Tema</td><td>Reportes de brownout, pérdidas visuales y aterrizajes abortados como datos del SMS</td><td>M12</td></tr>
<tr><td>Base 1.13 — Evaluación de riesgo operacional</td><td>Evaluación de riesgo con mitigaciones <strong>antes de iniciar una actividad nueva o modificada</strong></td><td>Nueva LZ, nueva base, operación nocturna o técnica DVE nueva: análisis de riesgo y gestión del cambio</td><td>M4, M13</td></tr>
<tr><td>Base 2.1 / 2.3 — Diseño de helipuertos y evaluación de sitios</td><td>2.3: <strong>evaluar cada sitio nuevo antes de operar</strong> e incorporar el resultado a la evaluación de riesgo (1.13)</td><td>Relevamiento de helisuperficies de yacimiento: tipo de suelo, estabilización, riego, obstáculos, iluminación</td><td>M3</td></tr>
<tr><td>Base 2.6 — Meteorología en destino</td><td>Tema</td><td>Pedir a la locación viento, visibilidad y estado del suelo antes del despegue</td><td>M3, M4</td></tr>
<tr><td>Base 5.0 — CFIT: 5.1 a 5.10</td><td>Temas: noche o IFR con dos pilotos (5.1), VFR especial (5.2), equipamiento (5.3), planificación (5.4), simulador (5.5), recencia de aproximación y aterrizaje (5.6), piloto automático (5.7), aproximación estabilizada (5.8), <strong>motor y al aire obligatorio</strong> (5.9), TAWS (5.10)</td><td>Aborto sin culpa ante la pérdida de referencias; HTAWS con base al día; piloto automático para la transición a IMC</td><td>M5, M8, M9, M10</td></tr>
<tr><td>Base 6.0 — Pérdida de control (LOC-I): 6.1 a 6.5</td><td>Temas: política de automatización, multitripulación, CRM/ADM, monitoreo de datos de vuelo, LOSA</td><td>Desorientación espacial en DVE = principal camino a LOC-I; callouts y uso del AFCS</td><td>M1, M7, M8</td></tr>
<tr><td>Base 11.0 — Meteorología: 11.1 a 11.6</td><td>Temas: política de meteorología adversa, tormentas, radar meteorológico, cizalladura, <strong>mínimos VFR</strong>, frío</td><td>Mínimos propios del operador y disparadores de decisión temprana antes de entrar en DVE</td><td>M4, M9</td></tr>
<tr><td>Base 12.0 — Evacuación médica: 12.1 a 12.11</td><td>Temas: sujeción del equipo médico, peso y balanceo, traslados, comunicaciones, <strong>evaluación de riesgo</strong> (12.5), calificación de la tripulación (12.9), llegada a destino (12.11)</td><td>La evaluación de riesgo de la misión sanitaria debe incluir el DVE en la escena y en el hospital de destino</td><td>M4, M13</td></tr>
<tr><td>Base 13.0 — Defensas ante accidente</td><td>Temas: plan de respuesta a emergencias, ELT, seguimiento satelital, kit de supervivencia, arneses de torso</td><td>Defensas a la derecha del Bowtie de DVE: si el control preventivo falla, que el accidente sea sobrevivible</td><td>M13</td></tr>
<tr><td>OHO 3.1 — Gestión de la trayectoria</td><td>Procedimientos por tipo en el MO y <strong>motor y al aire obligatorio sin culpa</strong></td><td>La decisión de abortar en la altura de decisión no se discute después</td><td>M5, M7</td></tr>
<tr><td>OHO 3.2 — Uso eficaz de la automatización</td><td>Piloto automático o AFCS <strong>exigido para vuelos nocturnos o IFR</strong>, con política que mantenga la destreza manual</td><td>AW109E: usar el AFCS en la transición; BO 105: compensar con entrenamiento manual y mínimos más altos</td><td>M8</td></tr>
<tr><td>OHO 4.2 — Detectar y evitar obstáculos</td><td><strong>TAWS Clase A</strong> para vuelo IFR, nocturno o en montaña; gestión de la base de datos y entrenamiento en alertas</td><td>HTAWS al día en CABA (cables) y en la cordillera</td><td>M8, M10</td></tr>
<tr><td>OHO 4.3 — Mitigaciones de noche e IFR</td><td>Dos pilotos con habilitación de vuelo por instrumentos, bimotor y plan IFR; simulador inicial y anual; recencia de <strong>3 despegues y aterrizajes nocturnos en 90 días</strong></td><td>Referencia para fijar la recencia nocturna propia de Modena</td><td>M10, M12</td></tr>
<tr><td>OHO 4.4 — Radioaltímetro</td><td>Al menos uno con doble indicación y alerta sonora (AVAD); <strong>operativo de noche aunque la MEL permita diferirlo</strong></td><td>El radioaltímetro es la referencia primaria de altura en brownout: tratarlo como control crítico</td><td>M8</td></tr>
<tr><td>OHO 5.2 — Gestión de helipuertos</td><td>Responsable por sitio; <strong>vuelo de validación nocturno</strong> tras obra nueva o cambio de iluminación</td><td>Helipuertos hospitalarios y helisuperficies de yacimiento con iluminación nueva</td><td>M3, M10</td></tr>
<tr><td>OHO 6.3 — Política de meteorología adversa</td><td>Límites definidos para suspender o restringir el vuelo; entrenamiento en cizalladura y turbulencia</td><td>Viento fuerte patagónico con polvo en suspensión como límite explícito</td><td>M4, M9</td></tr>
<tr><td>OHO 10.1 — Evaluación de riesgo ante una convocatoria de emergencia</td><td><strong>Separar la decisión de seguridad de vuelo de la urgencia de la misión</strong></td><td>El piloto decide sin conocer la gravedad del paciente, o con un proceso que la aísla</td><td>M4</td></tr>
<tr><td>OHO 10.2 — Política de medevac nocturno</td><td>Medevac nocturno solo ante riesgo de vida; <strong>el piloto al mando tiene la última palabra</strong></td><td>Base para una política escrita de vuelos nocturnos sanitarios</td><td>M10, M13</td></tr>
<tr><td>OHO 1.4 / 1.5 — Competencia y multitripulación</td><td>Dos chequeos por año; roles PF/PM definidos; CRM o TEM al menos cada dos años</td><td>Roles del piloto y del ATO en los callouts de DVE</td><td>M7, M12</td></tr>
</table>
${NOTA}`
      },
      {
        title: "El servicio aerosanitario petrolero de Neuquén bajo la lupa BARS",
        html: `
<p>Según la prensa local, en septiembre de 2023 se inauguró en Neuquén un servicio de transporte aéreo sanitario <strong>operado por Modena</strong> y financiado por un consorcio de operadoras (YPF, PAE, Vista, Tecpetrol, Pluspetrol y Pampa Energía), de uso exclusivo de esas compañías. Opera todos los días <strong>de crepúsculo matutino a crepúsculo vespertino</strong>, «siempre y cuando las condiciones meteorológicas permitan» volar bajo reglas <strong>VFR</strong>, con el equipamiento de las unidades del SAME y capacidad para dos pacientes de alta complejidad (${A("nqnSanitario")}).</p>
${H.warn("Dato de prensa", "<p>La información proviene de una nota periodística de 2023. Confirmar con Operaciones de Modena el alcance vigente (horario, aeronave, base, exigencias BARS de cada operadora) antes de usarla como norma.</p>")}
<h3>Qué significa para el DVE</h3>
<table>
<tr><th>Característica del servicio</th><th>Amenaza DVE</th><th>Control BARS relacionado</th><th>Aplicación</th></tr>
<tr><td>Solo VFR diurno</td><td>IIMC por techo descendente o polvo en suspensión; luz rasante en los crepúsculos</td><td>Base 11.1 y 11.5; OHO 6.3</td><td>Mínimos propios más altos que los reglamentarios y hora límite de despegue que deje margen hasta el crepúsculo</td></tr>
<tr><td>Helisuperficies en yacimientos</td><td>Brownout en locaciones de suelo suelto</td><td>Base 2.1, 2.3 y 1.13</td><td>Relevamiento previo de cada locación; pedido contractual de estabilización y riego</td></tr>
<tr><td>Misión sanitaria con presión de las operadoras</td><td>Decisión condicionada por la urgencia</td><td>Base 12.5; OHO 10.1</td><td>Evaluación de riesgo separada de la urgencia médica; el piloto al mando decide</td></tr>
<tr><td>Varias operadoras contratantes</td><td>Distintas exigencias sobre el mismo servicio</td><td>Auditoría BARS compartida</td><td>Un solo informe BARS reutilizable por todas; un solo estándar de DVE en el MO</td></tr>
<tr><td>Viento y polvo patagónicos</td><td>Polvo en suspensión, ráfagas en el estacionario</td><td>Base 11.0; OHO 6.3</td><td>Límite de viento y visibilidad escrito; sitio alternativo pavimentado</td></tr>
</table>
<h3>Evidencias que un auditor BARS pediría sobre DVE</h3>
<ol>
<li>Procedimiento de aproximación y despegue en suelo suelto en el MO, con técnica y altura de decisión.</li>
<li>Registros de entrenamiento y de chequeos semestrales que incluyan DVE e IIMC (base 1.3).</li>
<li>Relevamientos de helisuperficies y evaluaciones de riesgo de cada locación (base 2.3 y 1.13).</li>
<li>Política de meteorología adversa y mínimos propios (base 11.1 y 11.5).</li>
<li>Reportes SMS de pérdidas visuales y abortos, con análisis y acciones (base 1.11).</li>
<li>Estado del HTAWS, el radioaltímetro y el AFCS en el registro técnico (OHO 4.2, 4.4 y 3.2 como referencia).</li>
</ol>`
      }
    ],
    quiz: [
      { q: "Según la Flight Safety Foundation, los requisitos de BARS respecto de la regulación nacional:", o: ["La reemplazan en las operaciones contratadas", "Solo se aplican donde no hay regulación", "Tienen prioridad sobre la ANAC en yacimientos", "La complementan, pero no la reemplazan"], a: 3, why: "FSF: BARS «supplement, but do not replace, existing national and international regulations»." },
      { q: "¿Con qué modelo de riesgo se construyen todos los estándares BARS?", o: ["Bowtie: amenazas, controles, evento y defensas", "Modelo de queso suizo de Reason, únicamente", "Matriz de Pareto de causas frecuentes", "FMEA (análisis de modos y efectos de falla)"], a: 0, why: "FSF indica que todos los estándares se desarrollan y presentan en el modelo Bowtie." },
      { q: "En el estándar base BARS (v6), ¿qué amenaza agrupa los controles específicos de las misiones sanitarias?", o: ["12.0 Evacuación médica", "5.0 CFIT", "11.0 Meteorología", "8.0 Colisión en tierra"], a: 0, why: "La amenaza 12.0 Medical Evacuation incluye sujeción del equipo, comunicaciones, evaluación de riesgo y calificación de la tripulación." },
      { q: "El control BARS de evaluación de sitios (base 2.3) exige:", o: ["Evaluar todos los sitios una vez por año, aunque no hayan cambiado", "Evaluar cada sitio nuevo antes de operar e incorporar el resultado a la evaluación de riesgo", "Que el cliente certifique cada sitio ante la autoridad aeronáutica", "Evaluar solamente los sitios que se van a usar en operación nocturna"], a: 1, why: "2.3 pide evaluar cada sitio nuevo antes de operar y volcarlo a la evaluación de riesgo operacional (1.13)." },
      { q: "El estándar BARS Offshore (OHO 4.4) trata al radioaltímetro de forma que:", o: ["Puede diferirse por MEL en cualquier condición, de día o de noche", "Es opcional en bimotores equipados con piloto automático de 4 ejes", "Debe estar operativo de noche o en IFR aunque la MEL permita diferirlo", "Solo se exige en entrenamiento de simulador, no en la operación"], a: 2, why: "OHO 4.4: al menos un radioaltímetro con doble indicación y AVAD, operativo de noche o en IFR aun si la MEL permitiera diferirlo." },
      { q: "OHO 10.1, sobre la convocatoria a una misión de emergencia, busca:", o: ["Reducir el tiempo de respuesta entre la convocatoria y el despegue", "Que el médico de guardia apruebe el despegue antes de salir", "Eliminar el briefing en misiones urgentes para ganar tiempo", "Separar la decisión de seguridad de vuelo de la urgencia de la misión"], a: 3, why: "Es el mismo principio del curso: no hay emergencia médica que justifique una emergencia aeronáutica." },
      { q: "¿Por qué el estándar BARS Offshore es útil para Modena HEMS aunque no vuele offshore?", o: ["Porque es obligatorio para toda operación HEMS en la República Argentina", "Porque la ANAC lo adoptó como norma para las operaciones sanitarias", "Porque es el texto BARS más detallado sobre noche, automatización, TAWS y medevac", "Porque reemplaza al estándar base en las operaciones de evacuación médica"], a: 2, why: "Salvo que un contrato lo exija, OHO se usa como referencia de buenas prácticas." },
      { q: "Según la prensa (2023), el servicio aerosanitario petrolero de Neuquén operado por Modena vuela:", o: ["De crepúsculo a crepúsculo y solo en condiciones VFR", "Las 24 horas, de noche con NVG", "Solo en condiciones IFR, con dos pilotos", "De día y de noche, siempre en condiciones VFR"], a: 0, why: "La nota indica operación diaria de crepúsculo matutino a vespertino y solo con meteorología VFR. Confirmar el alcance vigente con Operaciones." },
      { q: "Un informe de auditoría BARS en estado «Ámbar» significa que:", o: ["El operador está suspendido y no puede operar el contrato", "Hay hallazgos abiertos dentro de plazo y se exige causa raíz y plan de acción", "El operador tiene tres o más años de auditorías completas", "Hay acciones correctivas vencidas o hallazgos P1 abiertos"], a: 1, why: "Ámbar: hallazgos abiertos dentro del plazo. Oro: tres o más años de auditorías completas. Rojo: acciones vencidas o hallazgos P1 abiertos." }
    ]
  });

  // ---------- Conexión BARS en otros módulos ----------
  const link = (id, title, rows, extra, quiz) => {
    const tbl = `<table><tr><th>Control BARS</th><th>Qué aporta a este módulo</th></tr>${rows.map((r) => `<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join("")}</table>`;
    COURSE.extend(id, { chapters: [{ title: "Conexión BARS: " + title, html: `<p>Controles BARS que se materializan en los contenidos de este módulo (detalle y mapa completo en M13).</p>${tbl}${extra || ""}${NOTA}` }], quiz: quiz || [] });
  };

  link("m03", "evaluación de sitios y helipuertos", [
    ["Base 1.13 — Evaluación de riesgo operacional", "Evaluación con mitigaciones antes de cualquier actividad nueva o modificada (nueva LZ, nueva base)."],
    ["Base 2.1 — Diseño de aeródromos y helipuertos", "Diseño de la helisuperficie: dimensiones, superficie, obstáculos, iluminación."],
    ["Base 2.3 — Evaluación de sitios de aterrizaje", "Cada sitio nuevo se evalúa antes de operar y el resultado entra en la evaluación de riesgo."],
    ["Base 2.6 — Meteorología en destino", "Datos de viento, visibilidad y estado del suelo desde la locación."],
    ["OHO 5.2 — Gestión de helipuertos", "Responsable designado por sitio y vuelo de validación nocturno tras cambios de iluminación."]
  ], H.key("En la práctica", "<p>El relevamiento de una helisuperficie de yacimiento debe registrar si el suelo es suelto (riesgo de brownout), si se puede regar o estabilizar y cuál es el sitio alternativo. Ese registro es la evidencia del control 2.3.</p>"),
  [{ q: "En BARS, el relevamiento de una nueva helisuperficie de yacimiento con suelo suelto es evidencia del control:", o: ["Base 9.4 Sistema anticolisión TCAS", "Base 2.3 Evaluación de sitios de aterrizaje", "Base 7.1 Peso de pasajeros y carga", "OHO 13.9 Ventanas de burbuja en cabina"], a: 1, why: "2.3 exige evaluar cada sitio nuevo antes de operar." }]);

  link("m04", "evaluación de riesgo y presión de misión", [
    ["Base 1.11 — SMS del operador", "Marco donde viven el FRAT, los reportes y el análisis de tendencias."],
    ["Base 1.13 — Evaluación de riesgo operacional", "Riesgo evaluado y mitigado antes de lo nuevo o lo modificado."],
    ["Base 12.5 — Evaluación de riesgo en evacuación médica", "La misión sanitaria tiene su propio control de evaluación de riesgo."],
    ["OHO 10.1 — Evaluación de riesgo ante una convocatoria", "Separar la decisión de seguridad de vuelo de la urgencia de la misión."],
    ["OHO 6.3 — Política de meteorología adversa", "Límites escritos para suspender o restringir el vuelo."]
  ], "", [{ q: "¿Qué control BARS Offshore expresa que la urgencia médica no debe condicionar la decisión de volar?", o: ["OHO 8.2", "OHO 10.1", "OHO 7.5", "OHO 13.1"], a: 1, why: "OHO 10.1 (Emergency Callout Risk Assessment) separa la decisión de seguridad de vuelo de la urgencia." }]);

  link("m07", "CRM y multitripulación", [
    ["Base 6.2 / 6.3 — Multitripulación y CRM/ADM", "Controles contra la pérdida de control (LOC-I); el CRM es una barrera explícita."],
    ["OHO 1.5 — Operación multitripulación", "Roles de piloto a los mandos (PF) y piloto monitor (PM) definidos; CRM o TEM al menos cada dos años; ADM en monopiloto aprobado."],
    ["OHO 3.1 / Base 5.9 — Motor y al aire obligatorio", "Cualquier tripulante puede pedir el aborto y no hay culpa por ejecutarlo."]
  ]);

  link("m08", "instrumentos y automatización", [
    ["Base 5.7 / OHO 3.2 — Piloto automático y política de automatización", "Piloto automático o AFCS exigido de noche o en IFR (OHO); política que preserve la destreza manual."],
    ["Base 5.10 / OHO 4.2 — TAWS", "TAWS Clase A de noche, en IFR o en montaña (OHO); base de datos al día y entrenamiento en alertas."],
    ["OHO 4.4 — Radioaltímetro", "Doble indicación con alerta sonora; operativo de noche aunque la MEL permita diferirlo."],
    ["Base 6.4 — Monitoreo de datos de vuelo", "Permite detectar aproximaciones inestables y estacionarios bajos en suelo suelto."]
  ], H.key("Flota de Modena", "<p>El AW109E con AFCS se acerca más al estándar de OHO 3.2; en el BO 105 la barrera debe reforzarse con entrenamiento manual, mínimos más altos y la limitación de la operación (ver M13, flota).</p>"),
  [{ q: "Según BARS OHO 4.2, ¿qué equipo se exige para vuelos nocturnos, IFR o en montaña?", o: ["TCAS II", "FLIR", "TAWS Clase A", "Radar meteorológico monocromo"], a: 2, why: "OHO 4.2 pide TAWS Clase A, gestión de la base de datos y entrenamiento en alertas." }]);

  link("m09", "IIMC y meteorología", [
    ["Base 5.1 a 5.6 — Noche o IFR", "Dos pilotos, equipamiento, planificación, simulador y recencia de aproximaciones para la noche o IFR."],
    ["Base 11.1 — Política de meteorología adversa", "Disparadores escritos para no salir o volver antes de entrar en IMC."],
    ["Base 11.5 — Mínimos VFR", "El operador fija mínimos VFR propios, controlados por BARS."],
    ["OHO 4.3 — VFR especial", "VFR especial limitado a tripulación de dos y operación no hostil, con aprobación."]
  ], "", [{ q: "¿Qué control del estándar base BARS (v6) cubre los mínimos VFR propios del operador?", o: ["11.5", "7.3", "8.6", "10.8"], a: 0, why: "11.5 VFR Minimum Requirements, dentro de la amenaza 11.0 Meteorología." }]);

  link("m10", "operación nocturna", [
    ["OHO 4.3 — Mitigaciones de noche e IFR", "Recencia de 3 despegues y aterrizajes nocturnos en 90 días; simulador inicial y anual."],
    ["OHO 5.2 — Vuelo de validación nocturno", "Antes de operar de noche en un helipuerto nuevo o con iluminación modificada."],
    ["OHO 10.2 — Política de medevac nocturno", "Solo ante riesgo de vida; el piloto al mando tiene la última palabra."],
    ["OHO 11.5 — Guardias nocturnas", "Servicio dentro de los límites aprobados, con descanso durante la guardia."]
  ], "", [{ q: "La recencia nocturna de referencia en BARS OHO 4.3 es:", o: ["1 aterrizaje nocturno por año", "3 despegues y aterrizajes nocturnos en 90 días", "10 aterrizajes en 30 días", "6 despegues y aterrizajes nocturnos en 6 meses"], a: 1, why: "OHO 4.3: tres despegues y aterrizajes nocturnos (en helideck) en 90 días." }]);

  link("m12", "entrenamiento y evaluación", [
    ["Base 1.2 — Calificación, experiencia y recencia", "12 meses de experiencia en terreno similar, o el mínimo del regulador si es más exigente."],
    ["Base 1.3 — Chequeo y entrenamiento", "Entrenamiento anual, dos chequeos de vuelo por año y chequeo en línea antes de una zona nueva."],
    ["OHO 1.4 — Competencia", "Dos chequeos por año (semestrales en contratos de largo plazo) y entrenamiento regulatorio anual."],
    ["Marco CBT para BARS OHO (v2)", "Entrenamiento basado en competencias publicado por FSF: modelo para evaluar DVE por desempeño observable."]
  ], "", [{ q: "El estándar base BARS (1.3) exige, como regla, cuántos chequeos de vuelo por año:", o: ["Uno cada dos años", "Dos", "Cuatro", "Uno"], a: 1, why: "Entrenamiento anual y dos chequeos de vuelo por año (semestrales en contratos de largo plazo)." }]);

  // ---------- Recursos y horas ----------
  const m13 = COURSE.modules.find((m) => m.id === "m13");
  m13.hours += 3; // tres capítulos nuevos
  if (m13.res) {
    m13.res.links.push("barsStds", "barsBIG6", "barsOHO2", "nqnSanitario");
    m13.res.refs.push(
      "Flight Safety Foundation. <em>Basic Aviation Risk Standard — Implementation Guidelines</em>, versión 6, noviembre de 2016 (numeración de controles usada en este módulo).",
      "Flight Safety Foundation. <em>BARS Offshore Helicopter Operations — Safety Performance Requirements</em>, versión 3, diciembre de 2016.",
      "Flight Safety Foundation. <em>BARS Program Introduction</em>, septiembre de 2024; página «The BAR Standards and Manuals» (versiones vigentes, consultada en diciembre de 2026).",
      "Noticias NQN. «Se inauguró el servicio de transporte aéreo sanitario petrolero», 4 de septiembre de 2023."
    );
  }
})();
