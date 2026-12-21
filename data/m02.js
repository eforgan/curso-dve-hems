COURSE.add({
  id: "m02", n: 2, hours: 7,
  title: "Aerodinámica y riesgos asociados a la superficie",
  subtitle: "Efecto suelo, recirculación, vuelcos, momento de mástil, vortex ring y LTE",
  objectives: [
    "Explicar cómo el flujo descendente del rotor genera y recircula la nube de partículas",
    "Diferenciar vuelco estático y dinámico, y sus ángulos y acciones correctivas",
    "Reconocer las condiciones de vortex ring state y LTE en maniobras de aproximación DVE",
    "Interpretar el concepto de momento de mástil y aterrizaje brusco (caso LQ-FKA)"
  ],
  chapters: [
    {
      title: "Efecto suelo, flujo descendente y formación de la nube",
      html: `
<p>Un rotor principal produce sustentación acelerando una gran masa de aire hacia abajo. Cerca del suelo (en <strong>efecto suelo</strong>, aproximadamente a menos de un diámetro de rotor de altura), ese flujo choca contra la superficie, se desvía radialmente y arrastra partículas sueltas. Parte de ese material <strong>asciende en el borde del disco y vuelve a ser aspirado</strong> (recirculación), formando una nube cada vez más densa que envuelve a la aeronave.</p>
<ul>
<li>Cuanto <strong>más fina</strong> la partícula, <strong>más densa y persistente</strong> la nube (FSF).</li>
<li>El estacionario <em>prolonga</em> la exposición: el material tiene tiempo de recircular. Por eso el boletín desaconseja la aproximación normal con estacionario y descenso.</li>
<li>Con velocidad de avance, el flujo se desplaza hacia atrás y <strong>la nube queda detrás</strong> de la aeronave (Figura 4 del boletín).</li>
<li>La configuración influye: posición del rotor de cola, altura del tren y tipo de rotor; rotores de gran diámetro o en configuración coaxial pueden mostrar efectos más pronunciados (boletín §3).</li>
</ul>
${H.fig(`<svg class="fig" viewBox="0 0 640 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Aproximación normal vs con velocidad">
<rect width="640" height="230" fill="#fff"/>
<line x1="20" y1="190" x2="620" y2="190" stroke="#8b6b3d" stroke-width="4"/>
<text x="20" y="30" font-size="13" fill="#003087" font-weight="700">A) Aproximación normal al estacionario</text>
<path d="M30 40 Q200 60 300 160" stroke="#003087" fill="none" stroke-width="2.5" stroke-dasharray="6 4"/>
<rect x="290" y="150" width="34" height="14" rx="4" fill="#ff6600"/>
<ellipse cx="307" cy="165" rx="80" ry="22" fill="#c9a56a" opacity=".55"/>
<text x="360" y="130" font-size="12" fill="#c62828">nube recircula → brownout en el estacionario</text>
<text x="330" y="30" font-size="13" fill="#003087" font-weight="700">B) Con velocidad y ángulo menor</text>
<path d="M330 80 Q480 100 590 170" stroke="#1b8a4b" fill="none" stroke-width="2.5" stroke-dasharray="6 4"/>
<rect x="570" y="158" width="34" height="14" rx="4" fill="#ff6600"/>
<ellipse cx="520" cy="178" rx="70" ry="12" fill="#c9a56a" opacity=".55"/>
<text x="360" y="215" font-size="12" fill="#1b8a4b">la nube queda detrás de la aeronave</text>
</svg>`, "Esquema conceptual (basado en Figuras 3 y 4 del boletín JST). No a escala.")}
<h3>Dónde empieza el IMC</h3>
<p>La FSF indica que el IMC por brownout suele aparecer a <strong>10 a 20 ft AGL</strong> y es “instantáneo y completo”. Por eso <em>la altura de decisión</em> para la técnica elegida debe estar definida antes. Con 3 ft de altura y 10 kt (Cibecue) o 1–2 m (LQ-FKA), la tripulación ya no tiene margen de maniobra.</p>`
    },
    {
      title: "Vuelco lateral estático y dinámico",
      html: `
<h3>Vuelco estático (static rollover)</h3>
<p>Según el boletín, ocurre cuando, por la pendiente, la <strong>proyección vertical del centro de gravedad cae fuera del área de apoyo</strong> delimitada por el tren principal. La pérdida de referencias dificulta percibir la pendiente real y favorece esta condición. EHEST HE1 indica que, para la mayoría de los helicópteros, corresponde a un alabeo superior a <strong>30°</strong>.</p>
<h3>Vuelco dinámico (dynamic rollover)</h3>
<p>El helicóptero pivota sobre un patín/rueda (por ejemplo, enganchado en barro, hielo o un objeto, o en estacionario lateral con contacto) y supera el <strong>ángulo crítico de vuelco</strong>. EHEST HE1: típicamente <strong>13° a 17°</strong> (o el ángulo máximo de batimiento del rotor). Superado, “la aplicación de cíclico opuesto a tope no detendrá el vuelco”. Puede ocurrir a ángulos de alabeo mucho menores que el estático por <strong>exceso de colectivo combinado con la velocidad de alabeo</strong>.</p>
<table>
<tr><th>Fase (EHEST)</th><th>Qué sucede</th></tr>
<tr><td>Levantada al estacionario</td><td>Se sube colectivo; un patín queda como pivote; el cíclico lateral mantiene el disco nivelado; aparece una pequeña velocidad de alabeo</td></tr>
<tr><td>Vuelco dinámico</td><td>Más colectivo; se alcanza el ángulo crítico; ya no hay cíclico disponible; el componente horizontal del empuje <em>suma</em> a la velocidad de alabeo</td></tr>
<tr><td><strong>Acción correctiva</strong></td><td><strong>Bajar colectivo</strong> para quitar el componente horizontal del empuje, antes de que el CG pase el pivote</td></tr>
</table>
${H.danger("Aplicación DVE", "<p>En un DVE, la vía clásica al vuelco dinámico es: <em>ilusión de deriva → corrección lateral → patín enganchado/zanja/obstáculo → colectivo para escapar → vuelco</em>. Si el helicóptero está en contacto y pivotando: <strong>colectivo hacia abajo, no hacia arriba</strong>.</p>")}
<h3>Precauciones prácticas (EHEST + boletín)</h3>
<ul>
<li>No aterrizar ni despegar con deriva lateral; evitar el estacionario lateral cerca del suelo.</li>
<li>Verificar la pendiente y orientar la aeronave de modo que el tren quede paralelo a las curvas de nivel (lo más nivelado posible lateralmente), dentro de los límites de pendiente del RFM.</li>
<li>Levantar/aterrizar con colectivo suave, simétrico y sin velocidad de alabeo.</li>
<li>Los helicópteros se inclinan naturalmente al despegar del suelo: reservar atención para controlarlo.</li>
</ul>`
    },
    {
      title: "Momento de mástil y aterrizaje brusco (caso LQ-FKA)",
      html: `
<p>El BK117-C2 LQ-FKA registró, tras un toque con rebote, una <strong>excedencia del momento de mástil del 109,3 %</strong>, daño en la ballesta del esquí izquierdo y requirió inspección por aterrizaje brusco con reemplazo de componentes del tren.</p>
<p>El boletín (nota 2) explica el mecanismo en helicópteros con <strong>rotor rígido</strong> (también aplicable a rotores sin articulaciones de batimiento como el del BO 105, cuya cabeza rígida/hingeless transmite momentos de flexión al mástil): <em>en vuelo</em>, el fuselaje sigue la inclinación del disco y el momento de flexión es bajo; <em>en tierra</em>, el fuselaje no puede seguir al disco y el momento de flexión sobre el mástil <strong>puede aumentar considerablemente</strong>.</p>
<ul>
<li>Un toque con velocidad lateral o con cíclico desplazado aumenta el momento.</li>
<li>Tras un aterrizaje brusco se aplica la inspección del fabricante (<em>hard landing inspection</em>) —con costo operativo y de disponibilidad de la aeronave—.</li>
<li>Un aterrizaje “seguro” en DVE no es solo el que no vuelca: también debe preservar la estructura.</li>
</ul>
${H.info("Consulte su RFM", "<p>Las limitaciones y los procedimientos post-aterrizaje brusco/excedencia de cada aeronave (BO 105, AW109E, etc.) se establecen en el manual del fabricante. Este curso no las reemplaza.</p>")}`
    },
    {
      title: "Vortex ring state, LTE y otros peligros del vuelo lento",
      html: `
<h3>Vortex Ring State (VRS)</h3>
<p>Hay descenso potente a baja velocidad, con régimen cercano a la velocidad inducida: el helicóptero “se asienta” en su propia estela. Según EHEST HE1:</p>
<ul>
<li>Condición típica: <strong>velocidad &lt; 30 kt</strong> y <strong>régimen de descenso &gt; 500 ft/min</strong> en vuelo con potencia.</li>
<li>Efectos: vibración, controles poco efectivos, fluctuaciones de potencia y <strong>régimen de descenso que puede superar los 3000 ft/min</strong>.</li>
<li>Recuperación: <strong>cíclico adelante</strong> para ganar velocidad (actitud acelerativa); salir cuando se alcance ~40 kt IAS; si no gana velocidad, <strong>bajar colectivo</strong> (autorrotación) y luego cíclico adelante.</li>
<li>La recuperación implica <em>pérdida considerable de altura</em>: imprescindible evitarlo cerca del suelo.</li>
</ul>
<p>El boletín conecta el VRS con la técnica de <strong>estacionario alto y descenso vertical</strong> (5.3.3) y remite al BSO “Helicópteros: pérdida de sustentación con potencia” (JST, 2024). Maniobras de riesgo según EHEST: reconocimientos y aproximaciones en áreas confinadas, aproximaciones con viento de cola, aproximaciones empinadas, HOGE, quick-stops con viento de cola.</p>
<h3>Loss of Tail Rotor Effectiveness (LTE)</h3>
<ul>
<li>Guiñada no comandada por empuje insuficiente del rotor de cola; típica a baja velocidad (&lt; 30 kt) y alta potencia, con el pedal crítico cerca del fin de recorrido.</li>
<li>Operaciones HEMS de riesgo (EHEST): reconocimiento del sitio, alta altitud-densidad, vientos adversos o turbulentos.</li>
<li>Recuperación: <strong>pedal opuesto a fondo</strong>, actitud acelerativa para ganar velocidad y, si la altura lo permite, reducir potencia.</li>
</ul>
${H.warn("Por qué importa en DVE", "<p>Un piloto que pierde el horizonte y no detecta la guiñada (boletín 2.1) puede encontrarse con LTE incipiente a baja altura. La combinación <em>estacionario en DVE + viento adverso + potencia alta</em> es una receta de pérdida de control. La preferencia del boletín por técnicas que <strong>evitan el estacionario</strong> también reduce la exposición a VRS y LTE.</p>")}`
    }
  ],
  quiz: [
    { q: "¿Qué ángulo de alabeo corresponde típicamente al vuelco estático según EHEST HE1?", o: ["Más de 10°", "Entre 13° y 17°", "Más de 60°", "Más de 30°"], a: 3, why: "El vuelco estático ocurre cuando el centro de gravedad pasa por fuera del punto de apoyo, a ángulos grandes; no confundir con el ángulo crítico del vuelco dinámico (13° a 17°)." },
    { q: "El ángulo crítico de vuelco dinámico típico es de:", o: ["5° a 8°", "13° a 17°", "25° a 30°", "Más de 30°"], a: 1, why: "Superado, el cíclico opuesto a tope no detiene el vuelco." },
    { q: "Si el helicóptero está pivotando sobre un patín durante el vuelco dinámico, la acción inicial es:", o: ["Subir el colectivo para despegar el patín apoyado", "Aplicar cíclico a tope hacia el lado contrario", "Bajar el colectivo con suavidad", "Aplicar pedal a fondo hacia el lado del patín apoyado"], a: 2, why: "Bajar colectivo elimina el componente horizontal del empuje que suma al alabeo." },
    { q: "Las condiciones típicas de vortex ring según EHEST son:", o: ["Velocidad < 30 kt y régimen de descenso > 500 ft/min con potencia", "Velocidad > 60 kt y régimen de descenso > 1500 ft/min con potencia", "Velocidad < 30 kt y régimen de descenso > 500 ft/min en autorrotación", "Velocidad < 10 kt y ascenso vertical con potencia máxima"], a: 0, why: "El rotor desciende dentro de su propio flujo inducido: baja velocidad, descenso de más de 500 ft/min y potencia aplicada." },
    { q: "El momento de mástil sobre el piso puede aumentar considerablemente porque:", o: ["El rotor gira por encima de su velocidad nominal", "El colectivo bajo reduce la rigidez del mástil", "El fuselaje no puede seguir la inclinación del disco", "El peso del helicóptero se concentra en un solo patín"], a: 2, why: "Nota 2 del boletín: en tierra el fuselaje no acompaña al disco." },
    { q: "Con respecto a la formación de la nube de polvo, la partícula más fina:", o: ["Genera una nube menos densa porque cae más rápido", "Se aleja con el flujo y despeja la zona de toque", "Solo influye si el suelo está húmedo", "Genera una nube más densa y persistente"], a: 3, why: "Cuanto más fina la partícula, más tiempo queda en suspensión y más se recircula en el flujo del rotor." },
    { q: "Para recuperar de LTE se debe:", o: ["Pedal a favor del giro y subir colectivo para salir de la condición", "Cíclico atrás para frenar y bajar a estacionario con potencia", "Mantener pedales neutros y esperar que el viento estabilice la guiñada", "Pedal opuesto a fondo, ganar velocidad y reducir potencia si la altura lo permite"], a: 3, why: "Contrarrestar el giro con pedal, ganar velocidad de traslación para que el estabilizador y el flujo ayuden, y reducir el torque que alimenta la guiñada." }
  ]
});
