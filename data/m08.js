COURSE.add({
  id: "m08", n: 8, hours: 7,
  title: "Instrumentos, automatización y tecnología",
  subtitle: "ADI, HSI, radar altímetro, piloto automático, NVG y sistemas de ayuda a la visión degradada",
  objectives: [
    "Ordenar el cross-check de instrumentos para operar por referencia instrumental a baja altura",
    "Usar con criterio el piloto automático en aproximación y despegue DVE",
    "Conocer las tecnologías de mitigación (visión sintética, TSAS, sensores) y sus límites",
    "Comprender el efecto de las luces y los NVG en polvo/nieve"
  ],
  chapters: [
    {
      title: "Cross-check instrumental a baja altura",
      html: `
<p>El boletín (§5.4.4) indica que, tras consolidar las maniobras sin estacionario en visual, deben practicarse en condiciones instrumentales: el piloto al mando mantiene la atención en <strong>ADI (indicador de actitud), HSI (indicador de situación horizontal) y altímetro o radioaltímetro</strong>, mientras otro tripulante atiende las referencias externas.</p>
<table>
<tr><th>Instrumento</th><th>Información</th><th>Uso en DVE</th></tr>
<tr><td><strong>ADI</strong></td><td>Alabeo y cabeceo</td><td>Control principal de actitud; <em>no corregir deriva con alabeo grande</em></td></tr>
<tr><td><strong>HSI / giróscopo direccional</strong></td><td>Rumbo y guiñada</td><td>Detecta guiñada no comandada</td></tr>
<tr><td><strong>Radioaltímetro</strong></td><td>Altura AGL (0–2500 ft)</td><td>Régimen y altura de decisión; alarma de altura</td></tr>
<tr><td><strong>Velocímetro (IAS) / GPS-groundspeed</strong></td><td>Velocidad aerodinámica y respecto al suelo</td><td>IAS no mide bien menos de ~40 kt; GPS o Doppler detectan deriva</td></tr>
<tr><td><strong>VSI</strong></td><td>Régimen vertical</td><td>Cumplir 300–400 ft/min</td></tr>
<tr><td><strong>Torque / temperatura de turbina</strong></td><td>Potencia</td><td>Evitar excedencias en máxima performance</td></tr>
</table>
<h3>Disposición del cross-check (sugerencia)</h3>
<ol>
<li><strong>ADI</strong> (nivel) → <strong>HSI</strong> (rumbo) → <strong>radioaltímetro</strong> (altura) → <strong>velocidad/groundspeed</strong> → vuelta al ADI.</li>
<li>Con deriva detectada: <em>actitud suave opuesta</em> y volver a nivelar; sin movimientos amplios.</li>
<li>Mantener el <strong>colectivo</strong> constante; el cambio brusco de potencia altera la guiñada.</li>
</ol>
${H.warn("Trampa del IAS", "<p>A baja velocidad el IAS es poco confiable y no indica deriva lateral. La referencia de movimiento respecto al suelo se obtiene de <strong>GPS/Doppler/INS</strong> (si está disponible y mostrado) o de la vista externa del tripulante.</p>")}`
    },
    {
      title: "Piloto automático y automatización",
      html: `
<p>El boletín recomienda, en despegue de máxima performance, <strong>delegar la maniobra al piloto automático</strong> en helicópteros con función de ascenso vertical. Artículos especializados (Vertical, AIN, Airbus Helicopters) insisten en que muchos pilotos <em>no usan el piloto automático en operación normal</em>, y por ello no lo emplean en emergencia; aprender sus modos “lleva minutos” y puede salvar la vida.</p>
<h3>Qué preguntarse sobre su AFCS</h3>
<ul>
<li>¿Tiene <strong>retención de actitud</strong> (ATT), de <strong>rumbo</strong> (HDG), de <strong>altitud</strong> (ALT) y de <strong>velocidad vertical</strong> (VS)?</li>
<li>¿Qué modos están <strong>disponibles a baja altura</strong>? ¿Hay mínimo de altura de uso (el RFM)?</li>
<li>¿Qué modo de <strong>“ida al aire”/go-around</strong> o <strong>ascenso vertical</strong> existe?</li>
<li>¿Qué ocurre con el <strong>trim release</strong>? (desacople de retención de actitud: puede causar deriva).</li>
<li>¿Cómo se desconecta rápido? ¿Qué indica la falla?</li>
</ul>
${H.key("Práctica recomendada", "<p>Entrenar en simulador y en vuelo con AFCS: <em>“engagement” rápido a rumbo+actitud+altitud</em> desde una actitud inusual inducida; luego pasar a una maniobra de recuperación; luego a un ascenso/aproximación guiados. Es una habilidad separada de pilotar sin ayuda.</p>")}
<h3>Riesgos de la automatización</h3>
<ul>
<li>Complacencia: monitorear modos activos, no asumir que “está volando”.</li>
<li>Modos no disponibles: algunas aeronaves (por ejemplo, BO 105 clásico) pueden no contar con AFCS; el curso debe adaptarse al equipamiento real.</li>
<li>Señales de falla (luz, aviso) y la reacción esperada de la tripulación.</li>
</ul>`
    },
    {
      title: "Luces, NVG y visión nocturna",
      html: `
<p>El boletín (§2.1) advierte que los NVG <strong>limitan el campo visual</strong> y reducen referencias; además, la luz del <strong>faro de aterrizaje puede ser reflejada por las partículas en suspensión hacia los dispositivos</strong>, degradando la imagen. “La utilización y orientación de las luces debe ajustarse a los procedimientos y limitaciones establecidos para la operación con NVG”.</p>
<ul>
<li>Los NVG amplifican luz visible y infrarroja cercana; con polvo denso, la imagen se “lava”. Los sensores térmicos (FLIR) ven mejor <em>a través</em> de algunas partículas, pero no ofrecen todo el contexto.</li>
<li>Ajustar el <strong>faro</strong> (dirección, intensidad, o apagarlo), usar <strong>luces IR</strong> si hay y el procedimiento lo prevé.</li>
<li>La luz del sitio (reflectores) crea “nubes iluminadas” (efecto “polvo de hadas”). Coordinar con tierra el apagado selectivo.</li>
<li>Entrenar: la <strong>transición NVG → instrumentos</strong> en 2 segundos; es una habilidad separada.</li>
</ul>`
    },
    {
      title: "Tecnologías de mitigación del brownout",
      html: `
<table>
<tr><th>Tecnología</th><th>Qué hace</th><th>Estado / observaciones</th></tr>
<tr><td><strong>Visión sintética “see and remember”</strong></td><td>Memoriza el terreno antes de la nube y lo muestra durante</td><td>Usada en DVE militares; la fusión de sensores y la base de datos son clave</td></tr>
<tr><td><strong>HSI/pantalla mejorada (“Brownout Kit”)</strong></td><td>Muestra velocidad sobre el suelo, régimen vertical, altura radar y rumbo en una pantalla</td><td>Kit del US Army (2004) citado por fuentes secundarias</td></tr>
<tr><td><strong>TSAS (tactile situation awareness)</strong></td><td>Chaleco con tactores que señala deriva/inclinación por tacto</td><td>En evaluación (Navy EE. UU.); reduce la carga visual</td></tr>
<tr><td><strong>Sensores avanzados</strong></td><td>Radar de banda ultra ancha, térmico y láser para “ver a través” de la nube</td><td>Estudiados; no se extienden aún en HEMS</td></tr>
<tr><td><strong>Tratamientos químicos del suelo</strong></td><td>Fijan partículas para evitar la nube</td><td>Deben ser durables y resistentes al clima</td></tr>
<tr><td><strong>Rotor con puntas modificadas</strong></td><td>Empuja el polvo lejos del fuselaje (EH-101/US101: “efecto donut”)</td><td>Conceptual / militar</td></tr>
<tr><td><strong>Doppler/“hover meter”</strong></td><td>Muestra velocidad horizontal respecto al suelo</td><td>Ayuda a anular deriva en estacionario</td></tr>
</table>
${H.info("Realidad del HEMS", "<p>En la práctica, la mayor parte de las flotas HEMS cuenta con <strong>ADI, HSI, radioaltímetro, GPS y quizá AFCS</strong>. Las tecnologías avanzadas no están disponibles; por eso la <strong>técnica de aproximación</strong>, la <strong>preparación del sitio</strong> y la <strong>coordinación</strong> son las defensas reales. Las fuentes de tecnología provienen de artículos de la FSF (2006) y Vertical (2013); verifique estado actual con los fabricantes.</p>")}`
    }
  ],
  quiz: [
    { q: "El boletín indica que en la práctica instrumental el piloto al mando atiende principalmente:", o: ["GPS, radio y reloj", "Torque, temperatura y combustible", "ADI, HSI y altímetro o radioaltímetro", "Velocímetro, variómetro y brújula"], a: 2, why: "Actitud, rumbo y altura son lo mínimo para mantener el control sin referencias externas." },
    { q: "Para detectar deriva a baja velocidad conviene usar:", o: ["La velocidad indicada (IAS) del anemómetro", "El variómetro y el altímetro barométrico", "El indicador de rumbo y el reloj de cabina", "GPS o Doppler (velocidad respecto del suelo)"], a: 3, why: "A baja velocidad la IAS no es fiable y no muestra la deriva; la velocidad respecto del suelo sí." },
    { q: "Con NVG, la luz del faro puede:", o: ["Mejorar el contraste del terreno dentro de la nube", "Reflejarse en las partículas y degradar la imagen", "Activar la protección y aclarar la imagen", "No afectar a los NVG si la luz es infrarroja"], a: 1, why: "La luz devuelta por las partículas satura la imagen y borra las referencias." },
    { q: "El TSAS es:", o: ["Un sensor de polvo que estima la densidad de la nube", "Un chaleco con tactores que informa deriva e inclinación por el tacto", "Un sistema de visión sintética en la pantalla de cabina", "Un radar que mide la altura sobre el terreno"], a: 1, why: "TSAS (Tactile Situation Awareness System) transmite deriva e inclinación por vibraciones en el torso, sin depender de la vista." },
    { q: "El boletín recomienda en el despegue de máxima performance:", o: ["Delegar la maniobra al piloto automático si tiene función de ascenso vertical", "Desconectar el piloto automático para tener control manual fino", "Hacer un estacionario prolongado para estabilizar antes de ascender", "Despegar con referencias visuales y pasar a instrumentos sobre 100 ft"], a: 0, why: "Si el piloto automático tiene modo de ascenso vertical, vuela la maniobra con más precisión y libera al piloto para monitorear." },
    { q: "Una trampa de la automatización es:", o: ["Revisar los modos activos antes de la maniobra", "Practicar el uso del piloto automático en simulador", "Asumir que el sistema vuela sin monitorear sus modos", "Usar el piloto automático para reducir la carga de trabajo"], a: 2, why: "El riesgo está en no saber qué modo está activo; la automatización exige monitoreo." },
    { q: "Las defensas reales en la mayoría de las flotas HEMS son:", o: ["Sistemas de visión sintética y radares de penetración de polvo", "Piloto automático con aterrizaje automático", "Técnica, preparación del sitio y coordinación", "Visores de realidad aumentada para el piloto"], a: 2, why: "Las tecnologías militares no están en la mayoría de las flotas civiles: las defensas disponibles son la técnica, el sitio y la tripulación." }
  ]
});
