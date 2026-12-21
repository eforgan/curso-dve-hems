COURSE.add({
  id: "m03", n: 3, hours: 7,
  title: "Factores externos y evaluación del sitio de aterrizaje HEMS",
  subtitle: "Terreno, meteorología, diseño del sitio, preparación y coordinación con tierra",
  objectives: [
    "Valorar los cuatro grupos de factores externos del boletín (terreno, diseño, meteorología, aeronave)",
    "Ejecutar un reconocimiento de sitio (alto y bajo) orientado a DVE",
    "Aplicar y solicitar medidas de preparación del terreno en la escena",
    "Instruir al personal de apoyo terrestre (bomberos, policía, señalero) con un briefing estandarizado"
  ],
  chapters: [
    {
      title: "Los factores externos según el boletín JST",
      html: `
<p>El brownout resulta de la interacción de factores, “algunos modificables y otros no”, que deben considerarse en la <strong>planificación y evaluación de riesgos previa al vuelo</strong>.</p>
<table>
<tr><th>Factor</th><th>Aumenta el riesgo</th><th>Reduce el riesgo</th></tr>
<tr><td><strong>Condiciones del terreno</strong></td><td>Suelo fino, seco y suelto (polvo, arena, tierra arada, restos de vegetación); poca o nula vegetación; <strong>corte o mantenimiento reciente de vegetación</strong></td><td>Césped denso, suelo compacto, superficies estabilizadas</td></tr>
<tr><td><strong>Diseño del helipuerto / zona</strong></td><td>Sin tratamiento antipolvo (riego, compactación, superficie estabilizada); obstáculos perimetrales que intensifican la turbulencia</td><td>Superficie tratada, perímetro despejado</td></tr>
<tr><td><strong>Meteorología</strong></td><td>Baja humedad relativa, viento calmo, radiación solar intensa</td><td>Precipitaciones recientes, suelo húmedo</td></tr>
<tr><td><strong>Configuración de la aeronave</strong></td><td>Rotores de gran diámetro; rotor coaxial; ubicación del rotor de cola; altura del tren</td><td>—</td></tr>
</table>
${H.key("Observación importante", "<p>El viento calmo <em>empeora</em> el brownout porque la nube no es arrastrada fuera de la zona. Con viento moderado de frente, la nube se desplaza hacia atrás de la aeronave. Es preferible aterrizar con viento de frente siempre que los obstáculos lo permitan.</p>")}
<h3>Contexto argentino para el análisis previo</h3>
<table>
<tr><th>Región/operación</th><th>Peligros DVE característicos</th></tr>
<tr><td>Norte árido (Santiago del Estero, Chaco, Salta, Catamarca)</td><td>Suelo seco muy fino, baja humedad; escenario de LQ-BHT, LQ-ZPR y LQ-FKA</td></tr>
<tr><td>Cuyo (Mendoza, San Juan)</td><td>Polvo y viento Zonda; terrenos rocosos y de piedemonte</td></tr>
<tr><td>Patagonia (Neuquén, Río Negro)</td><td>Estepa con polvo fino y grava; yacimientos YPF (locaciones de pozo); nieve en cordillera; viento fuerte; ceniza volcánica</td></tr>
<tr><td>Cordillera y alta montaña</td><td>Whiteout y flat light; altitud-densidad que reduce potencia disponible</td></tr>
<tr><td>CABA y conurbano</td><td>Helipuertos hospitalarios, techos con residuos sueltos, bruma/niebla; sitios improvisados (plazas, canchas, autopistas)</td></tr>
<tr><td>Litoral y Delta</td><td>Pérdida de textura sobre agua, niebla matinal</td></tr>
</table>`
    },
    {
      title: "Reconocimiento del sitio orientado a DVE",
      html: `
<p>El caso LQ-FKA identificó, entre otras causas, <em>“omisión de aspectos relacionados con el fenómeno brownout”</em>. El reconocimiento es la herramienta de mitigación más barata del que dispone el piloto.</p>
<h3>Reconocimiento alto (≈ 500 ft AGL o superior, según obstáculos)</h3>
<ul>
<li>El boletín señala que, a más de ~500 ft y con visión limpia, las dimensiones de la zona pueden parecer suficientes; <strong>en brownout los límites desaparecen</strong>. Memorizar el perímetro y los obstáculos ahora, no después.</li>
<li>Identificar <strong>tipo de superficie</strong> (polvo, grava, pasto, nieve, barro, asfalto) y marcas de uso previo.</li>
<li>Estimar <strong>pendiente</strong>, vegetación y escombros sueltos.</li>
<li>Evaluar <strong>viento</strong> (humo, copas de árboles, mangas) y direcciones de acceso/salida.</li>
<li>Elegir <strong>puntos de referencia</strong> en el perímetro (postes, árboles, vehículos) y una <strong>referencia de “toque”</strong> en el piso.</li>
<li>Seleccionar la <strong>senda de aproximación</strong> y la <strong>trayectoria de escape (ida al aire)</strong>.</li>
</ul>
<h3>Reconocimiento bajo / pasada de reconocimiento</h3>
<ul>
<li>Pasada sobre el sitio con velocidad, a altura y velocidad que permitan observar el piso, confirmar obstáculos (alambres, cables, redes) y comprobar la reacción del polvo.</li>
<li>Una pasada a baja velocidad cerca del suelo puede <strong>preformar</strong> la nube; no es aconsejable repetirla en terreno extremadamente suelto, salvo para dispersar partículas (ver despegue rodado).</li>
<li>Acordar con la tripulación la <strong>altura de decisión</strong> y la <strong>acción de aborto</strong>.</li>
</ul>
${H.warn("Obstáculos y alambrados", "<p>En LQ-FKA el campo estaba delimitado por <strong>alambrado perimetral y torres de iluminación</strong>. La tripulación consideró adecuada continuar el descenso <em>por la presencia de obstáculos</em> (no podía abortar con comodidad). Un sitio con obstáculos que bloquean la ida al aire restringe sus opciones: <em>decida el aborto antes de ingresar</em>.</p>")}
<h3>Fórmula mnemotécnica “SSSLOW” (propuesta didáctica del curso)</h3>
<p><strong>S</strong>uperficie · <strong>S</strong>ize/Dimensiones · <strong>S</strong>lope/Pendiente · <strong>L</strong>uces/iluminación · <strong>O</strong>bstáculos · <strong>W</strong>ind/Viento.</p>`
    },
    {
      title: "Preparación del terreno",
      html: `
<p>El boletín (§5.2) establece que la preparación del terreno “constituye una medida preventiva clave” capaz de “reducir significativamente la resuspensión de partículas”. Las acciones posibles:</p>
<table>
<tr><th>Medida</th><th>Detalle del boletín</th><th>Aplicación HEMS</th></tr>
<tr><td>Limpieza de superficie</td><td>Barrido, soplado o recolección; importante luego de mantenimiento de superficie o vegetación</td><td>Pedir a bomberos/policía que retiren residuos sueltos (arena de absorbentes, hojas, restos de poda)</td></tr>
<tr><td>Compactación</td><td>La eficacia depende del tipo de superficie</td><td>Tránsito controlado de vehículos pesados antes (con apoyo del municipio)</td></tr>
<tr><td>Estabilizantes químicos</td><td>Fijan partículas y generan una capa resistente</td><td>Para helipuertos permanentes (yacimientos, bases)</td></tr>
<tr><td>Superficies modulares</td><td>Mallas o plataformas portátiles; solución rápida en entornos temporales o de emergencia</td><td>Logística de base fija y puntos de reposicionamiento</td></tr>
<tr><td>Humedecimiento</td><td>Efectivo temporalmente; limitado por agua y logística</td><td>Autobombas de bomberos, camión regador; <strong>regar con antelación suficiente</strong> (la omisión del riego previo fue un hallazgo en LQ-FKA)</td></tr>
</table>
${H.key("Rol del ATO y de los bomberos", "<p>Para Modena HEMS, el ATO (bombero profesional) es el vínculo natural con tierra: puede solicitar riego, delimitar el sitio y comunicar por radio las condiciones del terreno. Incluir en el procedimiento un <strong>ítem de preparación del sitio</strong> en el pre-arribo.</p>")}
<h3>Ejemplo de solicitud a tierra (radio)</h3>
${H.call("HEMS → Tierra:  \"Sitio sin tratar. Solicito: 1) retirar objetos sueltos;\n2) humedecer 30 metros de radio, terminar 5 minutos antes de mi arribo;\n3) vehículos fuera del perímetro con luces bajas;\n4) un señalero con chaleco y linterna en el borde de barlovento;\n5) informar tipo de suelo, pendiente y obstáculos.\"")}
${H.info("Dimensiones del sitio", "<p>Las dimensiones mínimas de las zonas de operación dependen del tamaño de la aeronave, la clase de performance y la normativa del operador (MO). Consulte su MO. En DVE deben ser <em>más generosas</em> que para operación normal, porque se pierde percepción de límites.</p>")}`
    },
    {
      title: "Coordinación con apoyo terrestre y comunicaciones",
      html: `
<p>En LQ-FKA, un mecánico de la dotación cumplió funciones de <strong>señalero</strong>. La investigación identificó <strong>capacitación limitada del personal de apoyo</strong> y <strong>comunicación radial insuficiente</strong> sobre el terreno. A pedido de la tripulación se apagaron algunos reflectores (para evitar encandilamiento) y quedaron torres de iluminación; la reducción de luz y el polvo agravaron la pérdida de referencias.</p>
<h3>Briefing mínimo a tierra (tarjeta)</h3>
<ol>
<li>Mantener <strong>distancia</strong> y de pie <strong>de espaldas al viento</strong>; protegerse de partículas.</li>
<li>Señalero: <strong>una sola persona</strong> con linterna/chaleco, a barlovento, a distancia segura, brazos en “aterrice” hasta aviso.</li>
<li>Nada suelto en el sitio: lonas, conos livianos, cintas, sábanas, bolsas.</li>
<li>Vehículos fuera del perímetro; luces bajas y balizas apagadas o dirigidas hacia afuera.</li>
<li>Informar por radio: pendiente, suelo, cables, obstáculos, personas y animales.</li>
<li>Orden de abortar: <strong>“ARRIBA, ARRIBA”</strong> o la que establezca el procedimiento; cualquier miembro puede decirla.</li>
</ol>
<h3>Iluminación del sitio de noche</h3>
<ul>
<li>Evitar <strong>encandilamiento</strong>, pero no dejar el sitio sin <em>claves visuales de límite</em>.</li>
<li>Coordinar con tierra qué luces permanecen y cuáles se orientan hacia afuera.</li>
<li>Con NVG, evitar luces blancas/focos directos al aproximarse; ver Módulo 10.</li>
</ul>`
    }
  ],
  quiz: [
    { q: "¿Qué condición meteorológica favorece más la suspensión de partículas según el boletín?", o: ["Alta humedad relativa, viento moderado y cielo cubierto", "Baja humedad relativa, viento calmo y radiación solar intensa", "Lluvia reciente seguida de viento fuerte", "Temperatura baja con rocío matinal en el suelo"], a: 1, why: "El suelo seco y caliente, sin viento que desplace la nube, deja más partículas sueltas y en suspensión." },
    { q: "Una medida de preparación del terreno mencionada por el boletín es:", o: ["Marcar el sitio con lonas livianas para mejorar el contraste", "Pasar con el helicóptero en vuelo bajo para barrer el polvo", "Humedecimiento, siempre dependiendo de agua y logística", "Ubicar vehículos con luces altas dentro del sitio"], a: 2, why: "Regar la zona reduce las partículas sueltas; el boletín aclara que depende de la disponibilidad de agua y la logística." },
    { q: "En LQ-FKA, la investigación identificó como deficiencia de planificación:", o: ["Elección de un sitio con obstáculos sin haber hecho reconocimiento alto", "Falta de acondicionamiento del terreno (regado previo) y omisión del brownout", "Despacho sin verificar la meteorología en destino", "Cálculo de combustible insuficiente para el regreso"], a: 1, why: "El informe señala que no se regó el sitio y que el riesgo de brownout no se consideró en la planificación." },
    { q: "El reconocimiento alto sirve, en DVE, para:", o: ["Memorizar perímetro, obstáculos y referencias que se perderán en el brownout", "Verificar el viento con la manga antes de iniciar el descenso", "Comprobar que el señalero está ubicado en el lugar correcto", "Medir la longitud del sitio para elegir la técnica de despegue"], a: 0, why: "Desde altura se fijan los obstáculos, la senda y las referencias de toque que luego quedarán ocultas por la nube." },
    { q: "En brownout, una zona de aterrizaje de dimensiones “suficientes” a 500 ft puede resultar insuficiente porque:", o: ["El viento cambia de dirección al descender", "Se pierde la percepción de límites y obstáculos", "El flujo del rotor reduce la potencia disponible", "El suelo se ve más cerca de lo que está"], a: 1, why: "Dentro de la nube no se ven los límites del sitio, y un área amplia en reconocimiento deja de serlo en la práctica." },
    { q: "¿Qué ítem corresponde al briefing mínimo a tierra?", o: ["Ubicar lonas livianas para marcar el punto de toque", "Estacionar los vehículos con luces altas apuntando al sitio", "Retirar objetos sueltos y asignar un único señalero", "Que todo el personal en tierra transmita por radio lo que ve"], a: 2, why: "Los objetos sueltos son un peligro con el flujo del rotor, y un solo señalero evita indicaciones contradictorias." },
    { q: "El viento calmo respecto del brownout:", o: ["Lo reduce porque el flujo del rotor dispersa la nube hacia arriba", "Lo agrava porque la nube no se desplaza", "Lo reduce porque no hay ráfagas que levanten partículas", "No influye; solo importa el tipo de suelo"], a: 1, why: "Sin viento, la nube queda sobre el helicóptero y lo envuelve; con viento de frente, en cambio, queda detrás." }
  ]
});
