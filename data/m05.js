COURSE.add({
  id: "m05", n: 5, hours: 9,
  title: "Técnicas de aterrizaje en DVE",
  subtitle: "Aterrizaje con corrida, aproximación alta y toque, estacionario alto y descenso vertical",
  objectives: [
    "Describir las tres técnicas de aterrizaje del boletín JST con sus parámetros y limitaciones",
    "Seleccionar la técnica según terreno, obstáculos, potencia y equipamiento de la aeronave",
    "Definir puntos de decisión (altura, velocidad, referencia) y acciones de aborto",
    "Adaptar el concepto a whiteout, nieve, agua y noche"
  ],
  chapters: [
    {
      title: "Principios generales del aterrizaje en DVE",
      html: `
<p>El boletín (§5.3) establece que el ingreso a zonas susceptibles de DVE debe hacerse con técnicas que <strong>minimicen la pérdida de referencias visuales y eviten transiciones prolongadas al estacionario</strong>, siempre considerando el <strong>diagrama velocidad-altura (H-V)</strong> propio de cada helicóptero. Y en §2.2: “Frente a un DVE, no es aconsejable realizar una aproximación normal con un vuelo estacionario y posterior descenso. Se recomienda ingresar con cierta velocidad y un ángulo menor, de modo que el polvo generado por el disco de rotor quede detrás de la aeronave”.</p>
<table>
<tr><th>Concepto</th><th>Por qué importa</th></tr>
<tr><td><strong>Evitar el estacionario bajo</strong></td><td>La nube se forma en efecto suelo y tiene tiempo de recircular</td></tr>
<tr><td><strong>Mantener velocidad de traslación efectiva (ETL)</strong></td><td>Aumenta la sustentación, reduce la potencia necesaria y deja la nube detrás</td></tr>
<tr><td><strong>Respetar el H-V</strong></td><td>Las técnicas con velocidad a baja altura pueden pasar por zonas de “área prohibida” del diagrama</td></tr>
<tr><td><strong>Punto de contacto fijo</strong></td><td>Una referencia en el piso (marca, mancha, objeto) que no se pierde en la nube y se mira “a través”</td></tr>
<tr><td><strong>Tren de aterrizaje</strong></td><td>Una corrida con patines o ruedas depende del tipo de tren y del terreno</td></tr>
</table>
${H.warn("Decisión del piloto antes de la aproximación", "<p>Antes de ingresar, definir en voz alta con la tripulación: <strong>técnica elegida</strong>, <strong>velocidad objetivo</strong>, <strong>altura de decisión</strong>, <strong>referencia de toque</strong>, <strong>acción de aborto</strong> y <strong>quién vuela instrumentos</strong> si se pierde la visual.</p>")}`
    },
    {
      title: "Aterrizaje con corrida (running landing)",
      html: `
<p><strong>Descripción JST (5.3.1):</strong> aproximación con <strong>senda tendida</strong>, manteniendo una velocidad longitudinal hasta el contacto con el suelo. Reduce la recirculación antes del toque. Recomendable en <strong>superficies extensas, sin pendiente y de buena consistencia (terreno duro)</strong>.</p>
<h3>Procedimiento sugerido (didáctico)</h3>
<ol>
<li>Orientar la aproximación con viento de frente (o componente favorable) y sin obstáculos en la pista de corrida.</li>
<li>Senda tendida (menor ángulo que la normal) con velocidad de traslación efectiva; la nube se genera y <strong>queda detrás</strong>.</li>
<li>Reducir velocidad gradualmente, <strong>sin llegar al estacionario</strong>, manteniendo la actitud para toque suave con velocidad residual.</li>
<li>Tocar con el tren (ruedas o patines), cíclico levemente adelantado/neutro, colectivo bajando con suavidad; <strong>evitar frenadas bruscas</strong> que muevan la nube hacia adelante.</li>
<li>Dejar que la aeronave desacelere; cuando esté detenida, reducir colectivo con suavidad.</li>
</ol>
<h3>Condiciones y riesgos</h3>
<ul>
<li>Requiere longitud y firmeza; en suelo blando los patines pueden “clavarse” y causar vuelco o daño.</li>
<li>Con patines, una corrida sobre terreno irregular genera esfuerzo en el esquí y riesgo de vuelco dinámico.</li>
<li>Con ruedas (AW109E con tren retráctil) la corrida es más viable, siempre dentro de los límites del RFM de velocidad de contacto y frenos.</li>
<li>Sitios cercados, con zanjas o alambrados (LQ-FKA) limitan la distancia de corrida.</li>
</ul>
${H.info("HEMS", "<p>En la escena del accidente la corrida suele ser inviable por espacio. Se reserva para bases, helipuertos extensos, pistas o caminos amplios y rectos.</p>")}`
    },
    {
      title: "Aproximación alta y aterrizaje al toque (high approach / touchdown)",
      html: `
<p><strong>Descripción JST (5.3.2):</strong> iniciar la aproximación <strong>desde una altitud mayor (a partir de 200–250 ft)</strong>, con régimen de descenso controlado de <strong>300–400 ft/min</strong> y velocidad cercana a la de traslación efectiva. Al aproximarse al suelo se reduce el régimen de descenso para lograr un <strong>contacto firme pero seguro, sin desplazamiento longitudinal</strong>.</p>
<p>“Esta técnica evita el vuelo estacionario bajo, ayuda a mantener referencias visuales y es recomendable para terrenos blandos, irregulares o con obstáculos verticales cercanos. Se debe <strong>evitar una actitud de cola baja y desaceleraciones bruscas</strong>”.</p>
<table>
<tr><th>Parámetro</th><th>Valor orientativo (JST)</th></tr>
<tr><td>Altura de inicio</td><td>A partir de 200–250 ft</td></tr>
<tr><td>Régimen de descenso</td><td>300–400 ft/min controlado</td></tr>
<tr><td>Velocidad</td><td>Cercana a la de traslación efectiva</td></tr>
<tr><td>Contacto</td><td>Firme pero seguro, sin desplazamiento longitudinal</td></tr>
<tr><td>Evitar</td><td>Actitud de cola baja; desaceleración brusca</td></tr>
</table>
<h3>Cómo se ejecuta con criterio</h3>
<ol>
<li>Establecer la senda con el punto de contacto fijo en la mira; velocidad en el rango acordado.</li>
<li><strong>Régimen y velocidad constantes</strong>: los cambios bruscos de actitud causan “cola baja”, que frena y envía la nube hacia adelante.</li>
<li>Al acercarse a la nube, <strong>no perseguir</strong> las referencias que se pierden: mantener actitud y régimen; confiar en el instrumento (radar altímetro).</li>
<li>Reducir ligeramente el régimen justo antes del contacto, <strong>sin “arrastrar” el aterrizaje</strong> ni prolongar el flare.</li>
<li>Contacto con colectivo suave; no despegar de nuevo salvo aborto planificado.</li>
</ol>
${H.warn("Cuidado con el rebote", "<p>En LQ-FKA se produjo un pequeño rebote, daño en la ballesta y excedencia de momento de mástil. Un toque firme requiere <strong>control del cíclico y del colectivo tras el contacto</strong>; el rebote con deriva es el escenario de vuelco dinámico.</p>")}
${H.fig(`<svg class="fig" viewBox="0 0 640 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Perfil de aproximación alta y toque">
<rect width="640" height="220" fill="#fff"/>
<line x1="20" y1="190" x2="620" y2="190" stroke="#8b6b3d" stroke-width="4"/>
<path d="M30 40 L430 170 Q470 184 520 188" stroke="#003087" fill="none" stroke-width="3"/>
<circle cx="30" cy="40" r="5" fill="#ff6600"/><text x="40" y="35" font-size="12">200–250 ft: inicio</text>
<text x="170" y="115" font-size="12" fill="#003087" transform="rotate(18 170 115)">300–400 ft/min controlado</text>
<rect x="500" y="176" width="36" height="12" rx="4" fill="#ff6600"/>
<text x="440" y="150" font-size="12" fill="#c62828">nube se forma tarde, detrás</text>
<text x="20" y="212" font-size="12" fill="#5b6679">Esquema conceptual; respetar H-V y el RFM de la aeronave.</text>
</svg>`, "Perfil de aproximación alta (basado en la descripción del boletín JST 5.3.2).")}`
    },
    {
      title: "Estacionario alto y descenso vertical",
      html: `
<p><strong>Descripción JST (5.3.3):</strong> estacionario estabilizado a <strong>más de 100 ft</strong>, luego descenso vertical a bajo régimen (<strong>menor a 300 ft/min</strong>), <strong>barriendo visualmente la zona de contacto</strong>. Útil en zonas con pendiente, terreno reducido o superficies blandas, <em>siempre que haya potencia suficiente para sostener el estacionario sin efecto suelo (HOGE)</em>.</p>
<p>Advertencias del boletín: requiere <strong>especial atención para evitar el vortex ring</strong>; es fundamental <strong>mantener la referencia visual del suelo y complementar con instrumentos</strong>; se recomienda <strong>únicamente en aeronaves con suficiente potencia o sistemas automáticos de asistencia al aterrizaje, y en superficies duras y confinadas</strong>.</p>
<h3>Cuándo sí y cuándo no</h3>
<table>
<tr><th>Usar si…</th><th>Evitar si…</th></tr>
<tr><td>Terreno reducido o confinado (patio, plaza, claro en monte)</td><td>Potencia HOGE escasa o altitud-densidad alta</td></tr>
<tr><td>Pendiente que exige evaluar el piso</td><td>Suelo polvoriento fino y viento calmo (nube envolvente desde 100 ft)</td></tr>
<tr><td>Superficie dura y sin polvo suelto</td><td>Sin copiloto/ATO que vigile el exterior</td></tr>
<tr><td>Sistema automático de ayuda al aterrizaje o piloto automático con modo de descenso vertical</td><td>Viento fuerte o de cola que exponga a VRS o LTE</td></tr>
</table>
<h3>Parámetros de seguridad</h3>
<ul>
<li>Descenso &lt; 300 ft/min (menor al umbral de 500 ft/min asociado al VRS, EHEST HE1).</li>
<li>Control de <strong>deriva</strong> con groundspeed (GPS/Doppler) y radar altímetro.</li>
<li>Tener definido el <strong>punto de salida</strong>: ante pérdida de visual, <strong>potencia y ascenso por instrumentos</strong> (ver M6 y M9).</li>
<li>Tripulante con visión del suelo canta la altura y la deriva.</li>
</ul>
${H.call("Co-piloto/ATO (vigilancia exterior):\n  \"Cien pies, descenso estable, sin deriva.\"\n  \"Cincuenta, polvo adelante, referencia visible.\"\n  \"Treinta, pierdo referencia — PERDIDA VISUAL.\"\nPiloto (volando):\n  \"Instrumentos. Potencia. Aborto.\"")}`
    },
    {
      title: "Elección de técnica y variantes por ambiente",
      html: `
<h3>Matriz de selección</h3>
<table>
<tr><th>Escenario</th><th>Técnica preferente</th><th>Alternativa</th><th>No recomendada</th></tr>
<tr><td>Superficie extensa, dura, sin pendiente</td><td>Corrida</td><td>Alta y toque</td><td>Estacionario bajo</td></tr>
<tr><td>Terreno blando o irregular, obstáculos verticales cercanos</td><td>Alta y toque</td><td>Estacionario alto</td><td>Corrida</td></tr>
<tr><td>Pendiente o terreno reducido, superficie dura</td><td>Estacionario alto y descenso vertical</td><td>Alta y toque con velocidad mínima</td><td>Corrida</td></tr>
<tr><td>Polvo fino, viento calmo</td><td>Corrida o alta y toque</td><td>Sitio alternativo</td><td>Estacionario prolongado</td></tr>
<tr><td>Nieve fresca (whiteout)</td><td>Alta y toque con referencia de contraste</td><td>Pisar la nieve con otra técnica (con permiso del manual)</td><td>Estacionario bajo</td></tr>
<tr><td>Noche (con o sin NVG)</td><td>Con apoyo de instrumentos y piloto automático</td><td>Sitio con luces de referencia</td><td>Luces blancas directas con NVG</td></tr>
</table>
<h3>Whiteout y nieve</h3>
<ul>
<li>La FSF distingue <strong>whiteout atmosférico</strong> (en vuelo, horizonte indistinguible) y <strong>por nieve levantada</strong> (en el aterrizaje).</li>
<li>Prácticas habituales: aterrizar con <strong>referencias de contraste</strong> en el terreno (rocas, árboles, objetos oscuros colocados con anticipación); aproximar con velocidad y ángulo reducido; evitar aterrizar donde no hay contrastes.</li>
<li>Nieve compacta o con costra puede reducir la nube; la nieve polvo la agrava.</li>
<li>La FSF informa de accidentes por whiteout también en aviones: <strong>no es un problema exclusivo del helicóptero</strong>.</li>
</ul>
<h3>Agua</h3>
<ul>
<li>El boletín menciona la pérdida de referencias sobre agua “con menor intensidad”. La FSF agrega que gotas levantadas que descienden iluminadas por luna o sol pueden producir <strong>ilusión de descenso</strong> que lleva a un contacto fuerte con la superficie.</li>
<li>Mantener la referencia de instrumentos (radar altímetro y velocidad) en operaciones sobre agua, de noche especialmente.</li>
</ul>
<h3>Ejercicio</h3>
<p>Para un sitio de tu región elige técnica, velocidad objetivo, altura de decisión y plan de aborto. Dibuja la senda de aproximación y de salida sobre una imagen satelital.</p>`
    }
  ],
  quiz: [
    { q: "El boletín JST desaconseja ante un DVE:", o: ["Aproximación normal con estacionario y posterior descenso", "Aproximación con velocidad y ángulo reducido", "Aterrizaje con corrida sobre superficie dura", "Aproximación alta con aterrizaje al toque"], a: 0, why: "El estacionario prolongado en efecto suelo es justo lo que forma y recircula la nube alrededor del helicóptero." },
    { q: "La aproximación alta y aterrizaje al toque se inicia:", o: ["A partir de 50–100 ft, con descenso de 500–700 ft/min", "A partir de 200–250 ft, con descenso controlado de 300–400 ft/min", "A partir de 500 ft, con descenso de 100 ft/min", "Desde estacionario a 100 ft, con descenso vertical"], a: 1, why: "Iniciar alto y con descenso controlado permite llegar al toque con algo de velocidad, dejando la nube detrás." },
    { q: "El aterrizaje con corrida es recomendable en:", o: ["Áreas confinadas, con obstáculos cerca de la senda final", "Terrenos blandos o con pastizal alto que amortigüen", "Superficies con pendiente suave que ayuden a frenar", "Superficies extensas, sin pendiente y de buena consistencia"], a: 3, why: "La corrida deja la nube detrás, pero necesita espacio, terreno firme y sin pendiente para no enganchar el tren." },
    { q: "El estacionario alto con descenso vertical se realiza a más de:", o: ["30 ft con descenso < 300 ft/min", "100 ft con descenso < 300 ft/min", "100 ft con descenso < 800 ft/min", "50 ft con descenso < 500 ft/min"], a: 1, why: "Altura suficiente para que la nube no alcance al helicóptero, y descenso lento para no entrar en anillo de vórtice." },
    { q: "Advertencia especial del estacionario alto:", o: ["Evitar la pérdida de efectividad del rotor de cola", "Evitar el vuelco dinámico", "Evitar la sobretemperatura del motor", "Evitar el anillo de vórtice"], a: 3, why: "El descenso vertical con potencia y sin velocidad es la condición típica del anillo de vórtice; por eso se limita a menos de 300 ft/min." },
    { q: "En la aproximación alta, hay que evitar:", o: ["Régimen de descenso constante", "Usar el radioaltímetro como referencia", "Actitud de cola baja y desaceleraciones bruscas", "Mantener una referencia de toque"], a: 2, why: "Una cola baja puede hacer tocar primero con el rotor de cola, y una desaceleración brusca alcanza la nube antes del toque." },
    { q: "Para nieve fresca con riesgo de whiteout se recomienda:", o: ["Estacionario bajo prolongado para que se asiente la nieve", "Aproximación vertical desde estacionario alto", "Aterrizar sobre la nieve más lisa y uniforme", "Referencias de contraste y aproximación con velocidad y ángulo reducido"], a: 3, why: "Sin contraste no hay referencias: se marcan referencias oscuras y se usa una técnica que deje la nube atrás." }
  ]
});
