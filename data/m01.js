COURSE.add({
  id: "m01", n: 1, hours: 6,
  title: "Percepción y desorientación espacial",
  subtitle: "Cómo se engaña el sistema sensorial en un DVE y cómo contrarrestarlo",
  objectives: [
    "Describir la integración visual–vestibular–somatosensorial y qué ocurre cuando falta la visión",
    "Reconocer las ilusiones propias del brownout/whiteout: horizonte falso, deriva lateral, guiñada inadvertida",
    "Identificar las ilusiones clásicas (somatogravitatoria, inclinación, espiral de la muerte, agujero negro)",
    "Aplicar contramedidas: transferencia inmediata a instrumentos, carga de trabajo, apoyo de cabina"
  ],
  chapters: [
    {
      title: "Los tres sistemas de orientación",
      html: `
<p>El boletín JST explica que la percepción de posición, movimiento y actitud surge de la <strong>integración de señales visuales, vestibulares y sensoriales (propioceptivas)</strong>. Cuando uno falla, los demás intentan compensar. En condiciones normales la visión es la fuente confiable; en brownout, whiteout o vuelo IFR <strong>el sistema vestibular adquiere un papel predominante</strong> — y es precisamente el menos fiable.</p>
<table>
<tr><th>Sistema</th><th>Qué mide</th><th>Limitación</th></tr>
<tr><td><strong>Visual</strong></td><td>Horizonte, texturas, movimiento relativo del suelo</td><td>Se pierde de golpe en DVE; además puede <em>engañar</em> (nube que se mueve)</td></tr>
<tr><td><strong>Vestibular</strong> (canales semicirculares y otolitos)</td><td>Aceleraciones angulares y lineales</td><td>No detecta velocidad constante; umbral de detección alto; confunde inclinación con aceleración</td></tr>
<tr><td><strong>Somatosensorial</strong> (“asiento del pantalón”)</td><td>Presión y vibración en el cuerpo</td><td>Impreciso e interpretable en maniobras con g variable</td></tr>
</table>
${H.key("Regla de oro", "<p>En un DVE <strong>los instrumentos mandan</strong>. Las sensaciones corporales son hipótesis, no datos. El piloto que “siente” que está inclinado pero ve el ADI nivelado debe creerle al ADI.</p>")}`
    },
    {
      title: "Ilusiones características del brownout y whiteout",
      html: `
<p>La nube de polvo ocupa gran parte del campo visual y se mueve casi uniformemente con el flujo del rotor. Esto genera, según el boletín:</p>
<ol>
<li><strong>Horizonte inclinado falso</strong>: el piloto percibe la aeronave inclinada cuando está estacionaria. Si intenta “nivelar” sobre esa referencia, genera una inclinación real cerca del suelo.</li>
<li><strong>Ilusión de desplazamiento lateral (vección)</strong>: el movimiento de las partículas hace creer que el helicóptero se desplaza aunque esté en estacionario. La corrección puede producir <strong>deriva lateral inadvertida</strong> y colisión con objetos que enganchan el patín → <strong>vuelco dinámico</strong>.</li>
<li><strong>Guiñada no detectada</strong>: sin referencias, la respuesta al torque del rotor principal y la acción del rotor de cola pueden iniciar un giro no intencional, acompañado a veces de desplazamiento lateral.</li>
<li><strong>Errores de pendiente y de límites</strong>: se dificulta percibir la pendiente real del terreno (→ vuelco estático) y los límites y obstáculos de la zona de aterrizaje.</li>
<li><strong>Luz propia reflejada</strong>: de noche, el faro de aterrizaje se refleja en las partículas hacia los NVG, degradando la imagen (“efecto polvo de hadas” en la bibliografía militar).</li>
</ol>
<p>Fuentes complementarias agregan la <strong>trampa de la inclinación en estacionario</strong>: la actitud de equilibrio en estacionario difiere de la de vuelo lento; 2–3° de alabeo pueden ser normales, y solo la referencia visual (ahora oculta) permitía detectarlos. También la <strong>trampa del cíclico</strong>: en helicópteros sin estabilización, un leve movimiento del cíclico se transforma en alabeo; en sistemas con retención de actitud, liberar el trim puede desacoplar la retención y producir deriva.</p>
${H.warn("Aplicación HEMS", "<p>Un piloto que, a 3 ft de altura y con 10 kt de avance, pierde referencias tiene dos opciones estratégicas: <strong>continuar el descenso a un régimen controlado y hacer contacto</strong> con la actitud y la velocidad que traía (como sucedió en LQ-FKA y Cibecue, con toque fuerte) o <strong>aplicar potencia y salir por instrumentos</strong>. La decisión debe estar tomada en el briefing, según altura, obstáculos y performance.</p>")}
<h3>Degradación general de las claves visuales (EHEST HE1)</h3>
<ul>
<li>Baja luz ambiente (crepúsculo, noche); bruma y deslumbramiento solar.</li>
<li>Falta de textura: zonas rurales sin luces, agua calma, campos de nieve.</li>
<li>Contornos poco definidos de terreno ascendente (nieve).</li>
<li><strong>Claves engañosas</strong>: horizonte falso por una hilera de luces lejanas, por ejemplo una ruta.</li>
<li>Obscurecimiento por precipitación o empañamiento del parabrisas.</li>
</ul>`
    },
    {
      title: "Desorientación espacial: tipos e ilusiones clásicas",
      html: `
<h3>Clasificación</h3>
<table>
<tr><th>Tipo</th><th>Descripción</th><th>Ejemplo</th></tr>
<tr><td><strong>Tipo I (no reconocida)</strong></td><td>El piloto no sabe que está desorientado; se siente cómodo</td><td>Descenso gradual en la oscuridad creyendo estar nivelado</td></tr>
<tr><td><strong>Tipo II (reconocida)</strong></td><td>El piloto percibe el conflicto sensorial y puede resolverlo con instrumentos</td><td>Sensación de inclinación vs ADI nivelado</td></tr>
<tr><td><strong>Tipo III (incapacitante)</strong></td><td>Conflicto tan intenso que impide controlar la aeronave</td><td>Vértigo, pánico, pérdida total de control</td></tr>
</table>
<h3>Ilusiones frecuentes</h3>
<ul>
<li><strong>Somatogravitatoria</strong>: una aceleración hacia adelante se interpreta como cabeceo hacia arriba (y una desaceleración como cabeceo hacia abajo). Peligrosa en despegues nocturnos sobre áreas oscuras: el piloto empuja el cíclico y entra en descenso con potencia.</li>
<li><strong>Inclinación (“leans”)</strong>: tras una corrección sub-umbral, la inclinación real se percibe como nivelado; al volver a nivelar, se siente un alabeo opuesto.</li>
<li><strong>Espiral de la muerte (graveyard spiral)</strong>: giro progresivo con pérdida de altura que el sistema vestibular no detecta; el piloto tira del cíclico y aprieta la espiral.</li>
<li><strong>Agujero negro</strong>: aproximación nocturna hacia luces aisladas sobre terreno oscuro; se tiende a volar bajo.</li>
<li><strong>Autocinesis</strong>: una luz fija en la oscuridad parece moverse; ocurre al mirarla demasiado tiempo.</li>
<li><strong>Vección</strong>: movimiento de la escena entera (polvo, nieve, agua) que genera sensación de movimiento propio.</li>
</ul>
<p>La hoja EHEST HE1 señala que la instrucción básica en vuelo por instrumentos <strong>se deteriora rápidamente</strong>: un piloto que no practicó recientemente no puede asumir que lo rescatará de un IIMC.</p>`
    },
    {
      title: "Contramedidas y gestión de la carga de trabajo",
      html: `
<h3>Contramedidas personales</h3>
<ol>
<li><strong>Cruzar y confiar</strong> en ADI, HSI, altímetro/radioaltímetro y velocímetro/GPS. Disponer los instrumentos como en el entrenamiento.</li>
<li><strong>Actuar sobre la actitud, no sobre la sensación</strong>: “nivelar el ADI, luego estabilizar rumbo, luego potencia”.</li>
<li><strong>Movimientos suaves</strong>: la mayor parte de los accidentes de DVE son por <em>sobrecorrección</em>.</li>
<li><strong>Preparar la transición visual → instrumental</strong> antes de la aproximación (el boletín exige que la planificación contemple esa transición).</li>
<li><strong>Dividir la atención</strong>: el que vuela mira instrumentos; otro tripulante mira el exterior (boletín 5.4.4).</li>
</ol>
<h3>Factores humanos que aumentan la vulnerabilidad</h3>
<ul>
<li>Fatiga, turnos nocturnos, ritmos circadianos, sueño insuficiente.</li>
<li>Falta de práctica reciente de instrumentos y de maniobras sin estacionario.</li>
<li>Presión de misión y fijación en el objetivo (“tengo que posar acá”).</li>
<li>Exceso de confianza por experiencia (los tres accidentes argentinos del boletín).</li>
<li>Alta carga de trabajo: comunicaciones con regulador/médico, navegación, evaluación del sitio.</li>
</ul>
${H.key("Autoevaluación IMSAFE adaptada a HEMS", "<p><strong>I</strong>llness · <strong>M</strong>edication · <strong>S</strong>tress · <strong>A</strong>lcohol · <strong>F</strong>atigue · <strong>E</strong>motion/Eating. Agregar: <strong>P</strong>resión de misión y <strong>D</strong>istracción por el caso clínico.</p>")}
<h3>Ejercicio</h3>
<p>Describí por escrito qué sensación esperás tener en tu aeronave (BO 105 / AW109E) cuando pierdas referencias a 5 ft, y cuál será tu <em>primera acción</em> definida. Compartilo con tu instructor en el debriefing.</p>`
    }
  ],
  quiz: [
    { q: "En brownout, según el boletín JST, ¿qué sistema sensorial cobra papel predominante?", o: ["El visual periférico", "El vestibular", "El propioceptivo (asiento y mandos)", "El auditivo (ruido del rotor)"], a: 1, why: "Al perder la visión confiable, el vestibular domina… aunque es poco fiable." },
    { q: "La ilusión de desplazamiento lateral por movimiento de partículas puede conducir a:", o: ["Anillo de vórtice por descenso vertical excesivo", "Pérdida de efectividad del rotor de cola", "Sobretorque por corrección excesiva de colectivo", "Vuelco dinámico por enganche de un patín"], a: 3, why: "El boletín la vincula con desplazamientos laterales inadvertidos y vuelco lateral dinámico." },
    { q: "¿Cuál es la acción correcta ante una sensación de inclinación que contradice el ADI?", o: ["Corregir la mitad según la sensación y la mitad según el ADI", "Mirar afuera hasta recuperar una referencia y luego corregir", "Creerle al ADI", "Mantener los mandos fijos hasta que pase la sensación"], a: 2, why: "La sensación vestibular puede ser falsa sin referencias visuales; el indicador de actitud es la referencia confiable." },
    { q: "La ilusión somatogravitatoria interpreta una aceleración hacia adelante como:", o: ["Cabeceo hacia abajo", "Alabeo hacia el lado de la aceleración", "Ascenso con velocidad constante", "Cabeceo hacia arriba"], a: 3, why: "Riesgo en despegues nocturnos: el piloto empuja el cíclico y desciende." },
    { q: "De noche, ¿qué efecto puede generar el faro de aterrizaje con NVG en un entorno con partículas?", o: ["Se refleja en las partículas hacia el NVG y reduce la calidad de imagen y las referencias", "Mejora el contraste del terreno porque ilumina la nube desde adentro", "Solo afecta al piloto que no usa NVG; el que los usa no nota cambios", "Apaga automáticamente los tubos por protección contra sobreexposición"], a: 0, why: "Boletín 2.1: la luz reflejada por las partículas degrada la imagen." },
    { q: "Para repartir la atención en maniobras sin referencias, el boletín recomienda:", o: ["Que el piloto alterne cada pocos segundos entre referencias externas e instrumentos", "Que ambos pilotos miren afuera y el mecánico lea los instrumentos", "Que el piloto atienda instrumentos mientras otro tripulante atiende referencias visuales externas", "Que el piloto mantenga la vista afuera y use el piloto automático para los instrumentos"], a: 2, why: "El reparto de tareas evita que una sola persona tenga que mirar afuera y adentro a la vez, que es cuando aparece la desorientación." },
    { q: "La desorientación Tipo I es aquella en que el piloto:", o: ["Reconoce el conflicto pero logra controlarlo", "Reconoce el conflicto y no logra controlar la aeronave", "No sabe que está desorientado", "Pierde la conciencia por aceleraciones sostenidas"], a: 2, why: "Tipo I: no reconocida. Tipo II: reconocida. Tipo III: incapacitante. La Tipo I es la más peligrosa porque el piloto no reacciona." }
  ]
});
