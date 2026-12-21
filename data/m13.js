COURSE.add({
  id: "m13", n: 13, hours: 10,
  title: "Regulaciones, BARS y aplicación en Modena HEMS",
  subtitle: "Cómo se materializan las normas y el estándar BARS en la gestión de DVE de la flota y los contratos de Modena HEMS",
  objectives: [
    "Distinguir qué normas son vinculantes (ANAC), cuáles son referencia (EASA, FAA, EHEST, JST) y cuáles son contractuales (BARS)",
    "Explicar qué es BARS, qué no es, y cómo se usan los controles críticos en la gestión del riesgo de DVE",
    "Construir y usar un Bowtie de DVE con responsables y verificaciones para cada contrato de Modena HEMS",
    "Aplicar las particularidades de la flota (BO 105, AW109E) y de las zonas (CABA, Neuquén, Río Negro) a la técnica y al go/no-go",
    "Proponer procedimientos, indicadores y evidencias para auditorías (ANAC, clientes, BARS)"
  ],
  chapters: [
    {
      title: "Las capas normativas aplicadas al DVE",
      html: `
<p>El material de Modena CEAC plantea que el piloto aeroevacuador opera bajo <strong>tres capas simultáneas</strong>: las recomendaciones internacionales (EASA y FAA) como referencia de mejores prácticas, las regulaciones de la <strong>ANAC</strong> como marco jurídico vinculante y los estándares voluntarios de <strong>BARS</strong> como herramienta de gestión del riesgo<sup>[1]</sup>. Para los DVE conviene agregar una cuarta fuente, <strong>orientativa</strong>: los boletines de la JST y el material EHEST/FAA que usa este curso.</p>
<table>
<tr><th>Fuente</th><th>Naturaleza</th><th>Qué aporta sobre DVE</th><th>Cómo se aplica en Modena HEMS</th></tr>
<tr><td><strong>RAAC Parte 135 y Parte 91 (ANAC)</strong></td><td>Vinculante</td><td>Condiciones de operación, equipamiento, despacho y planificación, límites de tiempo de vuelo; reglas VFR/IFR y altitudes mínimas</td><td>Toda técnica o procedimiento de DVE debe estar <em>dentro de lo aprobado</em>: figurar en el Manual de Operaciones (MO) y en el programa de instrucción aprobado</td></tr>
<tr><td><strong>Certificación STAS (ANAC)</strong></td><td>Vinculante</td><td>Fija aeronaves habilitadas, zonas de operación, equipamiento médico y perfiles de tripulación<sup>[1]</sup></td><td>Operar fuera de las condiciones aprobadas (por ejemplo, NVIS sin tripulación habilitada o una helisuperficie no aprobada) es una violación regulatoria grave<sup>[1]</sup></td></tr>
<tr><td><strong>EASA Part-SPA, Subparte L (SPA.HEMS)</strong></td><td>Referencia internacional</td><td>Aprobación HEMS, mínimos operativos (SPA.HEMS.120), sitios de operación, tripulación<sup>[2]</sup></td><td>Marco de comparación; Modena lo toma como estándar de buenas prácticas<sup>[1]</sup></td></tr>
<tr><td><strong>14 CFR Parte 135, Subparte L (FAA)</strong></td><td>Referencia internacional</td><td>135.609 (mínimos VFR en Clase G), 135.615 (planificación VFR: 300 ft de día y 500 ft de noche de separación de obstáculos en ruta), 135.617 (análisis de riesgo previo al vuelo con planilla firmada y conservada 90 días)<sup>[3]</sup></td><td>Modelo de <em>planilla de riesgo</em> y de planificación; útil para diseñar el FRAT de Modena</td></tr>
<tr><td><strong>OACI Anexo 19 (SMS)</strong></td><td>Estándar internacional (vía normativa local)</td><td>Gestión de la seguridad operacional: identificación de peligros, gestión de riesgos, aseguramiento y promoción</td><td>Marco del SMS de Modena; el reporte de eventos DVE alimenta el SMS</td></tr>
<tr><td><strong>BARS (Flight Safety Foundation)</strong></td><td>Voluntario / contractual</td><td>Gestión basada en riesgo de la aviación contratada; auditorías reutilizables<sup>[4]</sup></td><td>Aplicable a los contratos en yacimientos (Vista Energy, YPF)<sup>[1]</sup></td></tr>
<tr><td><strong>JST, EHEST, FAA Handbook</strong></td><td>Orientativo</td><td>Técnicas y buenas prácticas de DVE (este curso)</td><td>Se incorporan a MO y entrenamiento mediante el proceso de gestión del cambio</td></tr>
</table>
${H.key("Regla de oro regulatoria", "<p><strong>Una buena práctica no se vuelve procedimiento por estar en un boletín.</strong> Para que una técnica de DVE sea parte de la operación de Modena debe ser (1) coherente con el RFM de cada aeronave, (2) incorporada al MO, (3) entrenada y evaluada dentro del programa de instrucción y (4) comunicada a la ANAC cuando corresponda por el tipo de cambio. Hasta entonces es material de estudio.</p>")}
<h3>Lo que el marco normativo no resuelve por sí solo</h3>
<ul>
<li><strong>La norma fija mínimos; el DVE ocurre en los márgenes.</strong> Cumplir los mínimos meteorológicos no impide que un campo de tierra seco genere un brownout a 3 ft.</li>
<li><strong>Los reglamentos suelen regular el sitio y la meteorología, no la técnica</strong> de aproximación. La técnica depende del manual de vuelo y del entrenamiento.</li>
<li><strong>Cumplimiento ≠ seguridad.</strong> El SMS y BARS buscan que los controles <em>funcionen</em>, no solo que existan en un manual.</li>
</ul>
${H.warn("Verificar vigencia", "<p>Los valores y requisitos de cada norma deben consultarse en su texto vigente (RAAC en el portal de la ANAC y el Boletín Oficial; SPA.HEMS en las Easy Access Rules de EASA; 14 CFR en eCFR). En las fuentes web consultadas no se pudo leer el texto completo de algunas tablas (SPA.HEMS.120 y 135.609), por lo que este curso no las reproduce.</p>")}`
    },
    {
      title: "BARS: qué es y cómo se usa",
      html: `
<h3>Definición y origen</h3>
<p>El <strong>Basic Aviation Risk Standard (BARS)</strong> es un programa de la <strong>Flight Safety Foundation (FSF)</strong>, desarrollado junto con el sector de recursos (minería, petróleo y gas) para que las organizaciones que <strong>contratan servicios aéreos</strong> cuenten con un estándar de gestión basada en riesgo y con un sistema de supervisión de los operadores contratados<sup>[4]</sup>. Es decir, <strong>no es una norma del Estado</strong>: es un estándar de la industria que normalmente se exige por vía contractual, y que <strong>no reemplaza el cumplimiento de la regulación nacional e internacional</strong>, que sigue siendo obligatorio<sup>[4]</sup>.</p>
<h3>Rasgos principales (según FSF y fuentes secundarias)</h3>
<ul>
<li><strong>Auditorías compartidas</strong>: el resultado de una auditoría a un operador puede reutilizarse por varios clientes contratantes, lo que reduce la duplicación<sup>[4]</sup>.</li>
<li><strong>Escala</strong>: FSF informó más de 350 auditorías en 140 operadores de 29 países en un comunicado, y luego la auditoría número 500<sup>[4]</sup> (cifras de una fecha pasada; consultar la cifra actual).</li>
<li><strong>Estándares por tipo de operación</strong>: además del estándar base, existen para operaciones helicopteradas especializadas, entre ellas carga externa, operaciones con NVG, prospección geofísica aérea, lucha contra incendios y operaciones <em>offshore</em> con helicópteros (BARS OHO, publicado en 2015 y actualizado en 2016)<sup>[4][5]</sup>.</li>
<li><strong>Auditor competente</strong>: la evaluación la realiza un especialista de aviación designado por la empresa o un auditor acreditado por FSF<sup>[4]</sup>.</li>
<li><strong>Controles críticos</strong>: FSF produjo un video que conecta el marco de aseguramiento BARS con la guía de buenas prácticas de gestión de controles críticos del ICMM<sup>[6]</sup>.</li>
</ul>
${H.info("Alcance de lo verificado", "<p>La fuente primaria (FSF) se consultó a través de buscadores; <strong>no se pudo leer el texto completo de los requisitos del estándar</strong>. Este módulo explica el <em>método</em> (riesgo, bowtie, controles críticos, auditoría) y lo que el material de Modena indica, pero <strong>no reproduce cláusulas de BARS</strong>. Para los requisitos exactos y su versión vigente, consultar el sitio de FSF o a la gerencia de Calidad/Seguridad de Modena.</p>")}
<h3>Por qué BARS importa en los contratos de Modena HEMS</h3>
<p>El material del curso de pilotos indica que las operaciones para <strong>Vista Energy</strong> (Neuquén) e <strong>YPF</strong> (Río Negro) ocurren en entornos industriales con riesgos no cubiertos por los estándares generales: gases tóxicos, obstáculos no relevados, helisuperficies privadas de distinto nivel de preparación y presión operativa de las empresas contratantes<sup>[1]</sup>. BARS es el marco que organiza esa gestión. <strong>Verifique con Operaciones/Calidad qué exige cada contrato</strong> (auditoría BARS, nivel de estándar, frecuencia): no todas las empresas lo requieren de la misma forma.</p>
<h3>Del Bowtie a los controles críticos</h3>
<p>El Bowtie (corbata de moño) ubica al centro un <strong>evento no deseado</strong>; a la izquierda, las <strong>amenazas</strong> y los <strong>controles preventivos</strong>; a la derecha, las <strong>consecuencias</strong> y los <strong>controles de mitigación o recuperación</strong><sup>[1]</sup>. La gestión de controles críticos agrega rigor:</p>
<table>
<tr><th>Concepto</th><th>Pregunta que responde</th><th>Ejemplo DVE</th></tr>
<tr><td><strong>Control crítico</strong></td><td>¿Cuál es el control cuya ausencia o falla aumentaría significativamente el riesgo aunque existan otros?</td><td>Técnica de aproximación sin estacionario con altura de decisión definida</td></tr>
<tr><td><strong>Objetivo del control</strong></td><td>¿Qué debe lograr?</td><td>Evitar permanecer en estacionario bajo en suelo suelto</td></tr>
<tr><td><strong>Criterio de desempeño</strong></td><td>¿Cómo sabemos que funciona?</td><td>Briefing completo con técnica, velocidad, altura de decisión y aborto verbalizados</td></tr>
<tr><td><strong>Responsable</strong></td><td>¿Quién responde por él?</td><td>Piloto al mando; Jefe de Instrucción (entrenamiento)</td></tr>
<tr><td><strong>Verificación</strong></td><td>¿Cómo y cuándo se comprueba?</td><td>Chequeo de línea; revisión de reportes; auditoría interna semestral</td></tr>
<tr><td><strong>Factores de degradación</strong></td><td>¿Qué debilita el control?</td><td>Fatiga, presión de misión, falta de práctica, procedimiento ausente</td></tr>
</table>
<p>Para aprender el método, ver los videos de bowtie y de BARS del final del módulo.</p>`
    },
    {
      title: "Bowtie de DVE para Modena HEMS, con responsables y verificaciones",
      html: `
<p>El curso de pilotos de Modena presenta como ejemplo un Bowtie del SAME Aéreo: evento “impacto con cables de alta tensión en CABA”, con controles como el circuito de reconocimiento, el asistente técnico como vigía de obstáculos, la base de datos HTAWS actualizada y el uso de imágenes certificadas<sup>[1]</sup>. Aquí se aplica el mismo método a tres eventos de DVE. Los controles marcados con ★ son candidatos a <strong>controles críticos</strong>.</p>
<h3>Bowtie A — Pérdida de referencias visuales en la aproximación/despegue de una LZ de suelo suelto</h3>
<p><strong>Evento no deseado:</strong> pérdida de referencias visuales a baja altura/velocidad con la aeronave comprometida (brownout/whiteout).</p>
<table>
<tr><th>Amenaza</th><th>Controles preventivos</th><th>Responsable</th><th>Verificación</th></tr>
<tr><td>Suelo fino, seco y suelto; viento calmo</td><td>★ Evaluación de sitio y FRAT con ítem de DVE · Pedir riego/limpieza a tierra · Sitio alternativo</td><td>Piloto / ATO / Despacho</td><td>Planilla firmada; reporte posterior</td></tr>
<tr><td>Técnica inadecuada (estacionario bajo)</td><td>★ Elección de técnica sin estacionario (corrida / alta y toque / estacionario alto) y briefing</td><td>Piloto al mando</td><td>Chequeo de línea; auditoría de briefing</td></tr>
<tr><td>Potencia insuficiente para la técnica</td><td>Tablas de performance en el cálculo previo; densidad de altitud (Neuquén)</td><td>Piloto</td><td>Registro de cálculo en EFB</td></tr>
<tr><td>Apoyo terrestre poco entrenado</td><td>Briefing estándar a tierra; un único señalero; radio con 4 datos (suelo, pendiente, obstáculos, personas)</td><td>ATO / Despacho</td><td>Lista de verificación del ATO</td></tr>
<tr><td>Luces mal gestionadas (noche/NVG)</td><td>Coordinación de iluminación con tierra; procedimiento de luces NVG</td><td>Piloto / ATO</td><td>Briefing nocturno</td></tr>
<tr><td>Entrenamiento insuficiente</td><td>★ Programa de instrucción DVE (visual → instrumental) y recurrente</td><td>Jefe de Instrucción</td><td>Registros de entrenamiento; auditoría</td></tr>
</table>
<table>
<tr><th>Consecuencia</th><th>Controles de recuperación / mitigación</th><th>Responsable</th><th>Verificación</th></tr>
<tr><td>Pérdida de control cerca del suelo</td><td>★ Altura de decisión y callout “PERDIDA VISUAL, INSTRUMENTOS” · ★ Transición inmediata a instrumentos · AFCS si disponible · Copiloto/ATO con vigilancia exterior</td><td>Piloto / ATO</td><td>Ejercicios en simulador; debriefing</td></tr>
<tr><td>Vuelco dinámico/estático</td><td>Evitar deriva; bajar colectivo ante pivote; pendiente dentro de límites</td><td>Piloto</td><td>Entrenamiento teórico/práctico</td></tr>
<tr><td>Daño estructural (momento de mástil, aterrizaje brusco)</td><td>Procedimiento de reporte e inspección post-evento (RFM)</td><td>Piloto / Mantenimiento</td><td>Libro de a bordo; reporte SMS</td></tr>
<tr><td>Lesiones a paciente/tripulación</td><td>Sujeción del paciente; EPP; protocolo de notificación de accidente y ELT<sup>[1]</sup></td><td>Médico / ATO</td><td>Checklist pre-misión</td></tr>
</table>
<h3>Bowtie B — IIMC en ruta o en aproximación (CABA, Patagonia)</h3>
<p><strong>Evento:</strong> entrada inadvertida en IMC. <strong>Amenazas:</strong> niebla irradiada nocturna, sudestada, tormentas convectivas rápidas, niebla de inversión térmica, polvo en suspensión, techo descendente. <strong>Controles clave:</strong></p>
<ul>
<li>★ <strong>Proceso Go/No-Go</strong> de Modena: METAR, TAF de 2 horas, imágenes certificadas, evaluación de la ruta, consulta al Despacho del SAME y <em>decisión conservadora</em> (“si hay duda, la respuesta es No”)<sup>[1]</sup>.</li>
<li>★ <strong>Disparadores de decisión temprana</strong> (techo descendente, visibilidad cercana al mínimo) con aterrizaje precautorio.</li>
<li>★ <strong>Entrenamiento IIMC</strong> y uso del piloto automático (si el equipamiento lo permite).</li>
<li>Autoridad inviolable del piloto al mando y cultura de no-castigo por declinar<sup>[1]</sup>.</li>
</ul>
<h3>Bowtie C — Colisión con obstáculo en LZ urbana nocturna (ejemplo del curso de Modena)</h3>
<p>Se mantiene el diagrama del curso de Modena (cables no relevados, vuelo sin NVG, HTAWS sin base actualizada, presión temporal), agregando el <strong>DVE urbano</strong> como amenaza: reflejos de luces, bruma, polvo de obra, techos con residuos. Controles: circuito de reconocimiento, ATO como vigía, base HTAWS actualizada e imágenes certificadas<sup>[1]</sup>.</p>
${H.key("Cómo usarlo", "<ol><li>Antes del turno: revisar qué controles críticos están <strong>activos</strong> (¿HTAWS al día?, ¿ATO con entrenamiento reciente?, ¿AFCS operativo?).</li><li>Si un control crítico no está disponible: <strong>mitigar o no volar esa misión</strong> (cambiar sitio, agregar tripulante, esperar).</li><li>Después del evento: registrar qué control falló y por qué (SMS).</li></ol>")}`
    },
    {
      title: "Aplicación por contrato y zona de operación",
      html: `
<p>El curso de pilotos de Modena describe las condiciones meteorológicas regionales de cada contrato<sup>[1]</sup>. A continuación se vinculan con los DVE y con controles específicos.</p>
<table>
<tr><th>Contrato / zona</th><th>Peligros propios (según el material de Modena)</th><th>Cómo se traducen en DVE</th><th>Controles recomendados</th></tr>
<tr><td><strong>SAME Aéreo — CABA</strong></td><td>Niebla irradiada nocturna (abril–agosto), sudestada (viento del SE de 40–80 km/h, lluvia, techo bajo, 2–4 días), tormentas convectivas veloces (menos de 30 min)<sup>[1]</sup>; ausencia de operación con grúa (toda extracción es por aterrizaje en LZ)<sup>[1]</sup></td><td>IIMC por techo bajo/niebla; DVE urbano por bruma, reflejos y polvo/residuos en sitios improvisados; LZ de escena con obstáculos</td><td>Go/No-Go con imágenes certificadas; HTAWS actualizado; ATO vigía; sitios alternativos hospitalarios; plan de precautorio</td></tr>
<tr><td><strong>Vista Energy — Neuquén</strong></td><td>Viento del oeste con más de 50 kt y ráfagas de hasta 80 kt en situaciones extremas; turbulencia orográfica en el piedemonte; visibilidad reducida por polvo en temporadas secas; densidad de altitud elevada en verano<sup>[1]</sup></td><td>Brownout en locaciones de grava/tierra; LTE y turbulencia con viento del sector posterior; menor potencia para técnicas de estacionario</td><td>Preferir técnicas con velocidad (corrida o alta y toque); evaluar viento antes del estacionario; cálculo de performance; solicitar al cliente tratamiento de helisuperficies</td></tr>
<tr><td><strong>YPF — Río Negro</strong></td><td>Niebla de inversión térmica en invierno (densa, persistente hasta avanzada la mañana); engelamiento con hasta −10 °C y humedad alta; polvo; chacras irrigadas<sup>[1]</sup></td><td>IMC por niebla en valle; DVE por polvo en locaciones; nieve/hielo en superficies</td><td>Go/No-Go con TAF y radar; precaución con engelamiento; coordinación con supervisor de yacimiento para riego y limpieza</td></tr>
</table>
<h3>Interfaz con el cliente (BARS: el operador y el contratante)</h3>
<p>Una de las ideas centrales de BARS es que el <strong>contratante comparte responsabilidad</strong> en reducir el riesgo del contexto en el que opera el helicóptero. Para DVE esto se traduce en pedidos concretos de Modena a Vista Energy e YPF:</p>
<ul>
<li><strong>Helisuperficies estabilizadas</strong> (compactación, estabilizantes, mallas o plataformas modulares) en las locaciones de uso frecuente (boletín JST §5.2).</li>
<li><strong>Riego programado</strong> antes del arribo cuando el suelo es suelto, con tiempo de secado/dispersión acordado.</li>
<li><strong>Balizamiento y manga de viento</strong> visibles; obstáculos relevados y publicados (torres, tendidos, equipos móviles).</li>
<li><strong>Personal de apoyo capacitado</strong> (señaleros) con un briefing estándar; canal de radio dedicado.</li>
<li>Reglas de uso: <strong>sin objetos sueltos</strong> ni vehículos dentro del perímetro durante la maniobra.</li>
</ul>
${H.warn("Caso de contraste", "<p>La investigación de LQ-FKA halló la falta de riego previo, la omisión del brownout, un señalero con capacitación limitada y comunicación radial insuficiente. Cada ítem tiene su control en esta tabla: si el contrato de la zona no los asegura, la misión parte con barreras ausentes.</p>")}`
    },
    {
      title: "La flota: BO 105 y AW109E frente al DVE",
      html: `
<p>El material de Modena indica que la flota está compuesta por el <strong>BO 105 Bölkow</strong> y el <strong>AW109E</strong>, certificados para las operaciones aprobadas en la STAS<sup>[1]</sup>. Las diferencias de diseño modifican la elección de la técnica. <strong>Lo que sigue son consideraciones de diseño de carácter general; las limitaciones y procedimientos válidos son los del RFM de cada matrícula.</strong></p>
<table>
<tr><th>Aspecto</th><th>BO 105</th><th>AW109E</th><th>Implicancia en DVE</th></tr>
<tr><td>Tren de aterrizaje</td><td>Patines</td><td>Ruedas (retráctil)</td><td>El despegue/aterrizaje <strong>rodado</strong> descrito por el boletín solo es viable con ruedas y sobre superficies duras y limpias; con patines, la corrida en terreno irregular implica riesgo de vuelco dinámico</td></tr>
<tr><td>Cabeza de rotor</td><td>Rotor sin articulaciones de batimiento (rígido/hingeless)</td><td>Verificar en el RFM</td><td>Rotores rígidos transmiten momentos de flexión al mástil; en tierra, un toque con deriva o cíclico desplazado puede elevar el momento de mástil (ver M2, caso LQ-FKA con BK117)</td></tr>
<tr><td>Sensibilidad a LTE</td><td>El material de Modena señala especial sensibilidad del rotor de cola<sup>[1]</sup></td><td>Verificar</td><td>Con viento del sector posterior y baja velocidad, evitar estacionario prolongado y cambios bruscos de potencia</td></tr>
<tr><td>LZ mínima orientativa</td><td>Alrededor de 25×25 m despejados, según el material de Modena<sup>[1]</sup></td><td>Verificar MO/RFM</td><td>En DVE se pierde percepción de límites: preferir sitios más amplios o marcar el perímetro</td></tr>
<tr><td>Piloto automático / AFCS</td><td>Verificar configuración de cada matrícula</td><td>Verificar configuración de cada matrícula</td><td>Determina si se puede delegar el ascenso vertical o el IIMC al sistema (ver M8, M9)</td></tr>
<tr><td>Habilitación NVIS</td><td>Según habilitación de la tripulación</td><td>Según habilitación de la tripulación</td><td>Operación NVG fuera de lo habilitado es violación grave<sup>[1]</sup></td></tr>
</table>
<h3>Cuadro a completar por Operaciones (por matrícula)</h3>
<table>
<tr><th>Dato (del RFM/MO)</th><th>BO 105</th><th>AW109E</th></tr>
<tr><td>Límite de pendiente de aterrizaje</td><td></td><td></td></tr>
<tr><td>Diagrama altura-velocidad (H-V)</td><td></td><td></td></tr>
<tr><td>Potencia disponible HOGE (según peso y densidad de altitud)</td><td></td><td></td></tr>
<tr><td>Modos del AFCS disponibles y altura mínima de uso</td><td></td><td></td></tr>
<tr><td>Velocidad máxima de contacto con ruedas / uso de frenos</td><td></td><td></td></tr>
<tr><td>Procedimiento tras aterrizaje brusco / excedencia de momento de mástil</td><td></td><td></td></tr>
<tr><td>Sentido de giro del rotor principal (efecto del torque en el viraje y la guiñada)</td><td></td><td></td></tr>
</table>
${H.info("Por qué este cuadro", "<p>Todas las técnicas del curso dependen de estos datos. Sin ellos, una instrucción como «descenso de 300–400 ft/min a 40 kt» no tiene respaldo para la aeronave concreta.</p>")}`
    },
    {
      title: "Procedimientos propuestos, SMS e indicadores para Modena HEMS",
      html: `
<h3>Go/No-Go ampliado con DVE</h3>
<p>El proceso actual de Modena tiene seis pasos: METAR, TAF a 2 horas, imágenes certificadas, evaluación de ruta, consulta al Despacho del SAME y decisión conservadora<sup>[1]</sup>. Se propone sumar tres pasos específicos de DVE:</p>
<ol>
<li>METAR actual del aeródromo más cercano.</li>
<li>TAF para las próximas 2 horas.</li>
<li>Imágenes certificadas del destino, si existen.</li>
<li>Evaluación de la ruta (obstáculos vs. techo).</li>
<li>Consulta con el Despacho del SAME.</li>
<li>Decisión conservadora: si hay duda, No.</li>
<li><strong>(Nuevo)</strong> Evaluar el sitio de destino con los cuatro grupos del boletín JST: terreno, diseño, meteorología y aeronave.</li>
<li><strong>(Nuevo)</strong> Definir técnica, altura de decisión y plan de aborto; verificar potencia con el peso real.</li>
<li><strong>(Nuevo)</strong> Confirmar con el ATO la preparación de tierra (riego, señalero, vehículos fuera, luces) y los controles críticos del Bowtie.</li>
</ol>
${H.key("Principio que ya forma parte del curso de Modena", "<p><strong>No existe ninguna emergencia médica que justifique crear una segunda emergencia aeronáutica</strong>; la decisión final sobre la viabilidad y seguridad del vuelo corresponde al piloto al mando y ninguna presión médica, operativa o contractual puede obligarlo a volar en condiciones que considere inseguras<sup>[1]</sup>.</p>")}
<h3>Compatibilizar el reconocimiento con el riesgo de nube</h3>
<p>El método de evaluación de LZ del curso de Modena prevé un circuito de reconocimiento a 300–500 ft AGL y luego una pasada baja a 50–100 ft AGL con velocidad reducida para confirmar detalles<sup>[1]</sup>. Sobre <strong>suelo suelto y seco</strong>, una pasada lenta y baja puede levantar polvo y sembrar la nube que luego se quiere evitar; además, no resuelve la pérdida de referencias en el aterrizaje. <strong>Propuesta a validar por Operaciones e Instrucción</strong>: en esos sitios, hacer el reconocimiento principal desde 300–500 ft (con las imágenes certificadas y, si es posible, información de tierra), y limitar la pasada baja a una pasada con velocidad de traslación efectiva y trayectoria igual a la de escape, sin estacionario.</p>
<h3>Roles resumidos</h3>
<table>
<tr><th>Rol</th><th>Responsabilidad en DVE</th></tr>
<tr><td>Piloto al mando</td><td>Decide ir/no ir, técnica, altura de decisión y aborto; vuela por instrumentos desde la altura acordada</td></tr>
<tr><td>ATO</td><td>Vigía exterior y de obstáculos; callouts de altura/deriva; coordinación con tierra; verifica preparación del sitio</td></tr>
<tr><td>Médico</td><td>Silencio durante la fase crítica; asegura paciente y equipo; informa condición clínica en el briefing (sin presionar)</td></tr>
<tr><td>Despacho / Operaciones</td><td>Información meteorológica y de sitio; respalda decisiones de no-ir; registra rechazos de otros operadores</td></tr>
<tr><td>Jefe de Instrucción</td><td>Programa DVE, estándares, recurrente</td></tr>
<tr><td>Seguridad Operacional (SMS)</td><td>Análisis de reportes, indicadores, revisión del Bowtie, gestión del cambio</td></tr>
</table>
<h3>Indicadores sugeridos</h3>
<ul>
<li>% de misiones a sitios no preparados con evaluación de DVE documentada.</li>
<li>N.º de abortos por DVE y reportes de cuasi-accidentes por trimestre (más reportes suele indicar mejor cultura, no más riesgo).</li>
<li>% de pilotos y ATO con entrenamiento DVE vigente (últimos 6/12 meses).</li>
<li>% de locaciones de clientes con tratamiento antipolvo y señalero capacitado.</li>
<li>Tiempo medio de transición a instrumentos en simulador.</li>
</ul>
<h3>Gestión del cambio para incorporar una técnica</h3>
<ol>
<li>Análisis de riesgo (Bowtie) y consulta al RFM del fabricante.</li>
<li>Redacción del procedimiento en el MO (con criterios de aborto y tolerancias).</li>
<li>Entrenamiento en simulador y en vuelo, con estándar de evaluación.</li>
<li>Comunicación a la ANAC según corresponda al tipo de modificación.</li>
<li>Seguimiento con indicadores y revisión a los seis meses.</li>
</ol>`
    },
    {
      title: "Matriz de cumplimiento y preparación de auditorías",
      html: `
<p>Una auditoría (ANAC, cliente o BARS) pregunta por <strong>evidencias</strong>: ¿qué procedimiento existe?, ¿quién lo cumple?, ¿cómo se verifica? La matriz siguiente es una plantilla para el tema DVE.</p>
<table>
<tr><th>Requisito / expectativa</th><th>Fuente</th><th>Evidencia</th><th>Responsable</th><th>Frecuencia</th></tr>
<tr><td>Operar solo dentro de lo aprobado (aeronaves, zonas, tripulación, NVIS)</td><td>RAAC 135 / STAS</td><td>Habilitaciones vigentes; plan de vuelo; MO</td><td>Operaciones</td><td>Cada misión</td></tr>
<tr><td>Procedimiento escrito de aproximación y despegue en DVE</td><td>Buenas prácticas JST/EHEST; gestión del cambio</td><td>Capítulo del MO con versión y firma</td><td>Jefe de Operaciones</td><td>Revisión semestral</td></tr>
<tr><td>Análisis de riesgo previo al vuelo (con sitio y DVE)</td><td>Modelo 14 CFR 135.617; Bowtie</td><td>Planilla firmada, archivada (referencia: 90 días)</td><td>Piloto</td><td>Cada misión</td></tr>
<tr><td>Entrenamiento DVE y IIMC vigente</td><td>Programa de instrucción; BARS (controles críticos)</td><td>Registros de simulador y vuelo</td><td>Jefe de Instrucción</td><td>Semestral / anual</td></tr>
<tr><td>Capacitación del apoyo terrestre</td><td>Hallazgos LQ-FKA; interfaz con cliente</td><td>Registro de charlas; tarjeta de briefing</td><td>ATO / Seguridad</td><td>Anual / por contrato</td></tr>
<tr><td>Helisuperficies del cliente en condición aceptable</td><td>BARS (contratante)</td><td>Inspección y fotos; acta con el cliente</td><td>Operaciones / cliente</td><td>Trimestral</td></tr>
<tr><td>Base de datos HTAWS e imágenes certificadas actualizadas</td><td>Control preventivo del Bowtie</td><td>Registro de actualización</td><td>Mantenimiento / Operaciones</td><td>Según ciclo del proveedor</td></tr>
<tr><td>Reporte y análisis de eventos DVE</td><td>SMS (Anexo 19)</td><td>Reportes, análisis, acciones</td><td>Seguridad Operacional</td><td>Continuo / trimestral</td></tr>
<tr><td>Cultura justa y autoridad del PIC</td><td>Política de seguridad; BARS</td><td>Política firmada; casos documentados</td><td>Gerencia</td><td>Anual</td></tr>
</table>
<h3>Preguntas que podría hacer un auditor sobre DVE</h3>
<ol>
<li>¿Dónde está escrito qué técnica usa el piloto en un sitio de suelo suelto, y quién la aprobó?</li>
<li>¿Cómo sabe que el piloto tiene práctica reciente de maniobras sin estacionario y de IIMC?</li>
<li>¿Qué hace el ATO y qué entrenamiento recibió?</li>
<li>¿Qué exige a los clientes en las helisuperficies? ¿Hay registros?</li>
<li>¿Cómo se investigó el último cuasi-accidente de DVE y qué cambió?</li>
<li>¿Cómo se asegura de que ninguna presión (médica o contractual) limite la autoridad del piloto?</li>
</ol>
${H.key("Para llevarse", "<p>Cumplir la norma es la base; <strong>demostrar</strong> que los controles críticos funcionan es lo que cierra el círculo. Ese es el espíritu de BARS, del SMS y de este curso.</p>")}`
    }
  ],
  res: {
    refs: [
      "Modena CEAC (material de curso). <em>Contenido 01 — Piloto Aeroevacuador, Fase Online</em>, Módulos I, II y IV (marco regulatorio, BARS y Bowtie, marco operativo, Go/No-Go, evaluación de LZ). Documento interno (carpeta CURSOS_HEMS).",
      "EASA. Part-SPA, Subparte L (SPA.HEMS) — Easy Access Rules for Air Operations; UK CAA, SPA.HEMS.120.",
      "FAA. 14 CFR 135.609, 135.615 y 135.617 (Subparte L, Parte 135); Federal Register, 21/02/2014, regla final HAA.",
      "Flight Safety Foundation. Programa BARS (páginas «About BARS», FAQ y comunicados citados por SKYbrary y FSF).",
      "FSF. <em>BARS Offshore Helicopter Operations Standard</em>, v3, diciembre de 2016.",
      "FSF. «BARS Critical Control Video» (vínculo con la guía de controles críticos del ICMM)."
    ],
    links: ["anacRoot", "raac135draft", "boletinOficial", "easaEAR", "ukSPA120", "cfr609", "cfr615", "cfr617", "fedreg", "bars", "barsAbout", "barsFAQ", "barsCritical", "barsTraining", "barsOHO", "barsIntro", "skyBARS", "skyRisk", "icao", "jst", "ehest1", "fsf"],
    videos: ["barsWebinar", "bowtieExplained", "bowtieBarriers", "bowtie7", "bowtieMgmt", "bowtieBarrierMgmt", "sms19es", "sms19en", "smsHAI", "hemsMission"]
  },
  quiz: [
    { q: "Dentro de las capas normativas de Modena HEMS, ¿cuál es el marco jurídico vinculante en Argentina?", o: ["EASA (Parte SPA.HEMS)", "ANAC (RAAC, certificación STAS)", "FSF (estándar BARS)", "FAA (14 CFR 135, Subparte L)"], a: 1, why: "EASA y FAA son referencia; BARS es voluntario/contractual; la ANAC es vinculante." },
    { q: "BARS es:", o: ["Un programa de la Flight Safety Foundation para gestionar el riesgo de la aviación contratada", "Un reglamento de la ANAC para las operaciones aéreas en yacimientos petroleros", "Una norma de la OACI de cumplimiento obligatorio para todas las operaciones HEMS", "Un estándar de la industria petrolera que reemplaza a la regulación nacional"], a: 0, why: "BARS es voluntario y contractual; complementa a la autoridad aeronáutica, no la reemplaza." },
    { q: "Una característica de BARS es que:", o: ["Cada cliente debe auditar por separado al operador cada año", "La auditoría la realiza la ANAC como parte de la certificación", "Solo se aplica a operaciones offshore, no a las terrestres", "El resultado de una auditoría puede reutilizarse por varios clientes"], a: 3, why: "Una auditoría BARS sirve a varios contratantes y evita auditorías duplicadas." },
    { q: "En el Bowtie, los controles de recuperación/mitigación se ubican:", o: ["A la izquierda del evento, sobre las amenazas", "En el centro, como parte del evento", "A la derecha del evento, sobre las consecuencias", "Debajo del diagrama, como factores de escalamiento"], a: 2, why: "Izquierda: amenazas y controles preventivos. Derecha: controles de recuperación y mitigación frente a las consecuencias." },
    { q: "Un control crítico es aquel:", o: ["El que exige la autoridad aeronáutica durante la certificación", "El que tiene mayor costo de implementación para el operador", "Cuya ausencia o falla aumentaría mucho el riesgo, aunque existan otros controles", "El que se aplica a la mayor cantidad de amenazas del Bowtie"], a: 2, why: "Un control es crítico por su peso en el riesgo, no por su costo ni por quién lo exige." },
    { q: "El principio del curso de Modena sobre la presión de misión indica que:", o: ["La urgencia médica autoriza a reducir los mínimos con acuerdo del médico", "No existe emergencia médica que justifique crear una segunda emergencia aeronáutica", "El piloto debe priorizar el tiempo de respuesta sobre las condiciones del sitio", "La decisión de volar se comparte entre el piloto y el médico"], a: 1, why: "La presión de la misión no puede justificar asumir un riesgo que ponga en peligro a la tripulación y al paciente." },
    { q: "El despegue/aterrizaje rodado del boletín JST es viable en la flota de Modena principalmente con:", o: ["BO 105 con patines sobre terreno firme", "Cualquiera de las dos aeronaves sobre pasto corto", "Ninguna, porque la técnica es solo militar", "AW109E con ruedas sobre superficie dura y limpia, según el RFM"], a: 3, why: "El despegue y aterrizaje rodado requiere tren de ruedas; el BO 105 tiene patines." },
    { q: "Sobre suelo suelto y seco, una pasada baja y lenta de reconocimiento puede:", o: ["Levantar polvo y sembrar la nube que luego se quiere evitar", "Asentar el polvo con el flujo del rotor", "Reemplazar el briefing con el personal en tierra", "Eliminar el riesgo de brownout en el aterrizaje"], a: 0, why: "Sobre suelo suelto, el flujo de una pasada baja levanta las partículas que después formarán la nube." },
    { q: "Para incorporar una técnica DVE a la operación de Modena, el paso correcto es:", o: ["Gestión del cambio: análisis de riesgo, RFM, MO, entrenamiento y aviso a la ANAC", "Aplicarla de inmediato porque figura en un boletín oficial de la JST", "Practicarla en vuelos reales de misión para que la tripulación gane experiencia", "Esperar a que el fabricante la incluya en el RFM y aplicarla sin más trámite"], a: 0, why: "Un boletín orienta; su incorporación requiere el proceso formal de gestión del cambio del SMS." },
    { q: "En la interfaz con el cliente (Vista Energy, YPF), un pedido coherente con BARS y con el boletín JST es:", o: ["Vehículos con luces altas dentro del perímetro para iluminar", "Helisuperficies estabilizadas, riego previo y señaleros capacitados", "Helisuperficies de tierra suelta sin balizamiento", "Personal sin capacitación que haga de señalero"], a: 1, why: "Son medidas del cliente que reducen el brownout y que BARS y el boletín piden." }
  ]
});
