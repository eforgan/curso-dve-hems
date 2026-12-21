COURSE.add({
  id: "m00", n: 0, hours: 6,
  title: "Fundamentos: qué es un entorno visual degradado",
  subtitle: "Definiciones, taxonomía, siniestralidad y marco documental para HEMS",
  objectives: [
    "Definir DVE, brownout, whiteout, flat light e IIMC y distinguir sus mecanismos",
    "Explicar por qué las operaciones HEMS están sobreexpuestas a los DVE",
    "Citar la evidencia de siniestralidad nacional (JST) e internacional (FSF, NTSB, HAI)",
    "Ubicar las normas y documentos de referencia aplicables (ANAC/RAAC, EASA SPA.HEMS, FAA Parte 135 Subparte L, EHEST, BARS)"
  ],
  chapters: [
    {
      title: "Definición y taxonomía de los DVE",
      html: `
<p>El Boletín de Seguridad Operacional de la <strong>Junta de Seguridad en el Transporte (JST)</strong> define el entorno visual degradado (<em>degraded visual environment</em>, DVE) como la situación en la que se <strong>pierde total o parcialmente la visibilidad en la cabina</strong> por la presencia de partículas en suspensión —polvo, arena, nieve, agua o restos de vegetación— removidas por la acción del rotor principal. Constituye un riesgo porque puede provocar <strong>desorientación espacial y pérdida de conciencia situacional</strong>.</p>
<p>En la práctica operativa el concepto es más amplio: un DVE es <em>cualquier condición en la que las referencias visuales disponibles no alcanzan para controlar la actitud, la posición y la velocidad del helicóptero</em>. Esa definición funcional incluye fenómenos que el boletín menciona (brownout, whiteout, agua, vuelo IFR) y otros que la hoja EHEST HE1 agrega (noche sin textura, horizonte falso, bruma, lluvia sobre el parabrisas).</p>
<table>
<tr><th>Fenómeno</th><th>Origen</th><th>Cuándo aparece</th><th>Particularidad</th></tr>
<tr><td><strong>Brownout</strong></td><td>Polvo/arena/tierra suelta recirculados por el flujo del rotor</td><td>Final de la aproximación y primeros pies del despegue, en efecto suelo</td><td>La FSF indica que la pérdida de referencias suele iniciar a <strong>10–20 ft AGL</strong> y es casi instantánea</td></tr>
<tr><td><strong>Whiteout por nieve levantada</strong></td><td>Nieve polvo removida por el rotor</td><td>Aterrizaje/despegue sobre nieve fresca y seca</td><td>El boletín JST lo asimila al brownout</td></tr>
<tr><td><strong>Whiteout atmosférico / flat light</strong></td><td>Terreno nevado indistinguible de un cielo cubierto</td><td>En vuelo, sin necesidad de rotor</td><td>Horizonte virtualmente indistinguible (FSF)</td></tr>
<tr><td><strong>Pérdida de referencias sobre agua</strong></td><td>Gotas/espuma levantadas, superficie sin textura</td><td>Estacionario sobre agua, vuelo nocturno sobre agua calma</td><td>El boletín indica “menor intensidad”; la FSF advierte sobre falsas sensaciones de descenso</td></tr>
<tr><td><strong>Nubes, niebla, precipitación</strong></td><td>Meteorología</td><td>En ruta o en aproximación</td><td>Origina el <strong>IIMC</strong>, la causa más letal en HEMS</td></tr>
<tr><td><strong>Noche sin textura</strong></td><td>Falta de luz ambiente y de relieve/luces</td><td>Zonas rurales, sin luna</td><td>“Agujero negro”; horizontes falsos por luces distantes</td></tr>
<tr><td><strong>Humo / cenizas</strong></td><td>Incendios, quema de pastizales, vulcanismo</td><td>Contexto regional (norte árido, Patagonia)</td><td>Se suma a la reducción de visibilidad y puede dañar motores</td></tr>
</table>
${H.key("Idea fuerza", "<p>Los DVE no son un tema “de zonas áridas o militares”. Toda aproximación a un sitio no preparado, nocturna o con baja visibilidad puede convertirse en un DVE <strong>en menos de un segundo</strong>. El piloto HEMS necesita un plan para ese momento <em>antes</em> de comenzar la aproximación.</p>")}
<h3>Por qué el HEMS está particularmente expuesto</h3>
<ul>
<li><strong>Sitios no preparados</strong>: escena de accidente, camino rural, campo de fútbol (caso LQ-FKA), yacimiento petrolero, banquina.</li>
<li><strong>Información incompleta del sitio</strong>: el piloto no conoce el suelo, la pendiente ni los obstáculos; apoyo terrestre con formación variable.</li>
<li><strong>Operación nocturna</strong> frecuente, con o sin NVG.</li>
<li><strong>Presión de misión</strong>: hay un paciente, tiempo comprometido y expectativas de los equipos.</li>
<li><strong>Tripulación mixta</strong>: médico y asistente técnico operativo (ATO) con roles definidos por procedimiento, no por experiencia aeronáutica.</li>
<li><strong>Poca práctica</strong>: las maniobras sin estacionario son poco frecuentes en operación convencional (el boletín lo recalca).</li>
</ul>`
    },
    {
      title: "Evidencia de siniestralidad",
      html: `
<h3>Argentina (JST)</h3>
<p>El boletín registra accidentes asociados al brownout incluso con pilotos muy experimentados: <strong>LQ-BHT</strong> (más de 1000 h), <strong>LQ-ZPR</strong> (más de 2200 h) y <strong>LQ-FKA</strong> (más de 1800 h), especialmente en zonas áridas del norte del país. La conclusión es directa: <em>la experiencia total no protege contra un fenómeno que exige una técnica específica y poco practicada</em>.</p>
<h3>Datos internacionales</h3>
<div class="kpi">
<div><b>56 s</b><span>tiempo promedio entre entrada en IIMC y accidente (HAI/USHST, citado por AIN 2021)</span></div>
<div><b>248</b><span>accidentes por IIMC/CFIT evitando clima, 2001–2013 (white paper HAI/GAMA/AHS/AEA, citado por AOPA)</span></div>
<div><b>~50 %</b><span>de esos pilotos tenían habilitación instrumental</span></div>
<div><b>25 % / 13 %</b><span>de los accidentes por desorientación espacial del US Army (1998) atribuidos a brownout / whiteout</span></div>
</div>
<ul>
<li><strong>Registro NTSB (1978–oct. 2006)</strong>, citado por la Flight Safety Foundation: 1 evento de brownout y 79 de whiteout en aviación civil de EE. UU.; 57 con aviones y 22 con helicópteros. El bajo número de brownouts civiles refleja la escasa operación en zonas áridas, no ausencia de riesgo.</li>
<li><strong>Operación militar</strong>: fuentes secundarias citan que más del 80 % de los incidentes de brownout con daño ocurrieron en <em>aterrizaje</em> y menos del 20 % en despegue (datos 2001–2007, Ejército EE. UU.). Es coherente con el boletín JST, que señala que en el despegue la tripulación “tiene mayor conocimiento de las condiciones del terreno”.</li>
<li><strong>Tiempo de reacción en IIMC</strong>: entre 45 segundos y 2,5 minutos hasta el impacto (AOPA, 2017, citando el white paper de 2015).</li>
</ul>
${H.warn("Cómo leer estas cifras", "<p>Son órdenes de magnitud de fuentes de distinta antigüedad y metodología. No se suman ni se comparan entre sí; sirven para dimensionar el problema. Para estadísticas actualizadas consultar NTSB CAROL, la base de la JST (<em>so.jst.gob.ar</em>) y los informes del European Helicopter Safety Team.</p>")}
<h3>Caso paradigmático HEMS: Cibecue, Arizona (2004)</h3>
<p>Un Eurocopter AS350B3 de servicio médico aproximó a un campo de béisbol. El piloto <strong>conocía el sitio</strong>, ya había encontrado polvo en un aterrizaje anterior, <strong>informó a la tripulación médica</strong> y eligió un sector con césped. A unos 3 ft AGL y 10 kt de velocidad se formó la nube de polvo y perdió todas las referencias; el helicóptero tocó fuerte primero sobre un patín y luego sobre el otro. Sin heridos, con daños sustanciales. El NTSB citó la falla en mantener un régimen de descenso adecuado, un mal cálculo del enderezamiento y, como factor contribuyente, el brownout.</p>
<p><strong>Lección</strong>: incluso con anticipación, briefing y elección de un sector mejor, la nube se forma. El plan de contingencia (qué hago si se forma) es tan importante como el plan de evitarla.</p>`
    },
    {
      title: "Marco documental y normativo",
      html: `
<p>Las operaciones HEMS se rigen por capas normativas simultáneas. Para DVE, los documentos clave son:</p>
<table>
<tr><th>Documento</th><th>Qué aporta para este tema</th></tr>
<tr><td><strong>Boletín JST “Helicópteros: entornos visuales degradados” (2026)</strong></td><td>Fenómenos, factores externos, caso LQ-FKA, buenas prácticas de cabina, terreno, aterrizaje, despegue y entrenamiento</td></tr>
<tr><td><strong>EHEST Leaflet HE1 “Safety Considerations”</strong> (EASA/EHEST)</td><td>DVE, escenarios de accidente A/B/C, lista de factores de riesgo 1–19, vortex ring, LTE, vuelco estático y dinámico</td></tr>
<tr><td><strong>FAA Helicopter Flying Handbook (FAA-H-8083-21B)</strong></td><td>Técnicas de aterrizaje sobre polvo/nieve, vuelco, desorientación espacial, recuperación de actitudes inusuales</td></tr>
<tr><td><strong>RAAC Parte 135 / certificación STAS (ANAC)</strong></td><td>Marco local obligatorio para el servicio de transporte aéreo sanitario</td></tr>
<tr><td><strong>EASA Part-SPA, Subparte L (SPA.HEMS)</strong></td><td>Aprobación específica HEMS, mínimos meteorológicos de despacho/en ruta (SPA.HEMS.120), sitios de operación, tripulación</td></tr>
<tr><td><strong>14 CFR Parte 135, Subparte L (FAA)</strong></td><td>135.609 mínimos VFR en espacio Clase G para HAA; 135.615 planificación VFR (separación de obstáculos 300 ft de día / 500 ft de noche); 135.617 <em>análisis de riesgo previo al vuelo</em> con planilla firmada y archivada 90 días</td></tr>
<tr><td><strong>BARS (Basic Aviation Risk Standard, FSF)</strong> y modelo Bowtie</td><td>Estructura para identificar amenazas y barreras</td></tr>
<tr><td><strong>Manual de Operaciones y RFM de la aeronave</strong></td><td>Limitaciones, tablas de performance, diagrama altura-velocidad (H-V), procedimientos específicos de la flota</td></tr>
</table>
${H.warn("Verificar antes de aplicar", "<p>Los <strong>valores numéricos de mínimos meteorológicos</strong> (techo/visibilidad por clase de espacio aéreo, de día/noche, tripulación simple o doble, clase de performance) cambian con las enmiendas. EASA aplica enmiendas a SPA.HEMS (Reglamento UE 2023/1020, vigencia declarada desde mayo de 2026) y el Reino Unido modifica la redacción de SPA.HEMS.120 a partir de octubre de 2025. Este curso <strong>no reproduce tablas de mínimos</strong>: consulte siempre el texto vigente de su operador y de la ANAC.</p>")}
<h3>Principios que atraviesan todo el curso</h3>
<ol>
<li><strong>Evitar &gt; Mitigar &gt; Recuperar.</strong> Cada etapa vale más que la siguiente.</li>
<li><strong>Decidir antes de estar comprometido.</strong> Los DVE castigan la decisión tardía.</li>
<li><strong>Las técnicas son orientativas</strong> (JST): se validan contra la aeronave, el sitio y la performance.</li>
<li><strong>La tripulación es la barrera principal</strong>: roles definidos, callouts, autoridad para abortar.</li>
<li><strong>Cultura justa</strong>: reportar cuasi-accidentes de DVE sin culpa permite mejorar procedimientos (como se hizo tras LQ-FKA en Santiago del Estero).</li>
</ol>`
    }
  ],
  quiz: [
    { q: "Según el boletín JST, un DVE se produce cuando:", o: ["Se pierde total o parcialmente la visibilidad en cabina por partículas en suspensión removidas por el rotor", "Se reduce la visibilidad en ruta por niebla o precipitación por debajo de los mínimos VFR", "La tripulación pierde la visual del terreno al pasar de iluminación urbana a zonas sin luces", "El viento del rotor desplaza objetos sueltos del sitio y obliga a abortar la aproximación"], a: 0, why: "Definición de la Introducción del boletín (polvo, arena, nieve, agua, restos de vegetación)." },
    { q: "¿A qué altura aproximada suele iniciarse la pérdida de referencias por brownout según la FSF?", o: ["Entre 50 y 80 ft AGL", "Entre 100 y 150 ft AGL", "Entre 10 y 20 ft AGL", "Entre 3 y 5 ft AGL, ya en el toque"], a: 2, why: "La nube se forma en efecto suelo, 10–20 ft AGL, y el IMC es prácticamente instantáneo." },
    { q: "¿Cuál de estos accidentes argentinos citados por el boletín involucró más de 2200 h de vuelo del piloto?", o: ["LQ-BHT", "LQ-FKA", "LQ-ZPR", "Los tres pilotos tenían menos de 1000 h"], a: 2, why: "LQ-BHT >1000 h, LQ-ZPR >2200 h, LQ-FKA >1800 h." },
    { q: "El tiempo promedio citado entre el ingreso inadvertido a IMC y el accidente es de aproximadamente:", o: ["Unos 3 minutos", "Unos 15 segundos", "Unos 8 minutos", "56 segundos"], a: 3, why: "Cifra del HAI/USHST citada en AIN (2021); AOPA da un rango de 45 s a 2,5 min." },
    { q: "En el caso Cibecue 2004, el piloto había anticipado el polvo. ¿Qué enseña el caso?", o: ["Que elegir un sector con césped elimina el riesgo de brownout si se hace briefing", "Que el brownout solo ocurre en aproximaciones de alta velocidad", "Que la causa principal fue la falta de experiencia del piloto en aterrizajes en escena", "Que además de evitar, se necesita un plan para cuando la nube igualmente se forma"], a: 3, why: "Hubo briefing y elección de un sector con césped, pero el brownout ocurrió a 3 ft y 10 kt." },
    { q: "¿Qué orden de prioridad de gestión de riesgo propone el curso?", o: ["Mitigar > Evitar > Recuperar", "Recuperar > Evitar > Mitigar", "Evitar > Mitigar > Recuperar", "Evitar > Recuperar > Mitigar"], a: 2, why: "Lo primero es no exponerse (evitar); si no se puede, reducir el riesgo (mitigar), y la recuperación es la última barrera, la menos fiable." },
    { q: "Respecto de los valores de mínimos meteorológicos HEMS, el curso indica:", o: ["Consultar siempre el texto vigente del operador y la ANAC, porque cambian con las enmiendas", "Usar como referencia fija la tabla de mínimos incluida en el curso", "Aplicar los mínimos de EASA SPA.HEMS, que prevalecen sobre la norma local", "Aplicar los mínimos VFR generales, porque HEMS no tiene mínimos propios"], a: 0, why: "El curso no reproduce tablas de mínimos: los valores normativos se verifican siempre contra el texto vigente del Manual de Operaciones y la ANAC." }
  ]
});
