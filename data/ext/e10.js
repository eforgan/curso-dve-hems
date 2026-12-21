COURSE.extend("m10", {
  chapters: [
    {
      title: "Explicación ampliada: noche, NVG y entornos especiales",
      html: `
<p>La noche reduce las claves visuales y favorece ilusiones (agujero negro, somatogravítica). Los NVG mejoran la percepción, pero tienen <strong>campo visual restringido (~40°), sin visión estereoscópica verdadera</strong> y se degradan con polvo, humo o niebla.</p>
<table>
<tr><th>Entorno</th><th>Riesgo DVE</th><th>Control sugerido</th></tr>
<tr><td>Noche sin luna</td><td>Pérdida de claves, “agujero negro”</td><td>Instrumentos, NVG, aproximación estabilizada</td></tr>
<tr><td>Noche con NVG</td><td>Brownout visible como halo; menor campo</td><td>Técnica sin estacionario, ATO vigía, doffing de emergencia</td></tr>
<tr><td>Humo / ceniza</td><td>Visibilidad y efectos sobre los motores</td><td>Evitar; rutas alternativas</td></tr>
<tr><td>Agua (mar, lago)</td><td>Sin textura, ilusión de altura</td><td>Radioaltímetro, referencia instrumental</td></tr>
<tr><td>Nieve</td><td>Whiteout por luz plana y nieve soplada</td><td>Marcadores en el suelo, técnica con velocidad</td></tr>
</table>
<h3>Ejemplo trabajado: doffing de emergencia</h3>
<p>Si los NVG fallan durante una maniobra crítica, el procedimiento (según el temario de Modena) es retirarlos con una mano manteniendo el control y pasar a vuelo visual o instrumental, gestionando la desorientación en la transición<sup>[1]</sup>. Debe practicarse en tierra y en simulador.</p>
${H.warn("Habilitación", "<p>La operación bajo NVIS debe ser conforme a la habilitación de la tripulación y a lo aprobado por la ANAC (STAS); fuera de eso es violación regulatoria grave (M13).</p>")}`
    },
    {
      title: "Noche: ilusiones y planificación paso a paso",
      html: `
<h3>Ilusiones típicas de la noche</h3>
<table>
<tr><th>Ilusión</th><th>Qué ocurre</th><th>Contramedida</th></tr>
<tr><td>Agujero negro</td><td>Aproximación sobre terreno oscuro hacia un sitio iluminado: se percibe más alto de lo real y se vuela bajo</td><td>Radioaltímetro y senda definida; no descender sin referencia de altura</td></tr>
<tr><td>Luces falsas</td><td>Confundir luces de tierra con estrellas o con otra aeronave</td><td>Contrastar con instrumentos; mantener actitud</td></tr>
<tr><td>Autocinesis</td><td>Una luz fija parece moverse al mirarla fijamente</td><td>Escanear, no fijar la mirada</td></tr>
<tr><td>Somatogravítica</td><td>Aceleración percibida como nariz arriba</td><td>Instrumentos en todo despegue sin referencias</td></tr>
</table>
<h3>Ejemplo trabajado: iluminación de una LZ de escena</h3>
<p>Un perímetro de 25×25 m (orientativo del BO 105 según el material de Modena<sup>[1]</sup>) se marca con luces en las cuatro esquinas y una quinta de referencia a barlovento. El criterio es dar al piloto un <em>cuadrado reconocible</em> y dirección del viento sin iluminar hacia el piloto (el deslumbramiento anula los NVG). Pedirlo por radio antes de llegar.</p>
<h3>Planificación nocturna: lista breve</h3>
<ol>
<li>Luna: fase y altura; contaminación lumínica en ruta.</li>
<li>Obstáculos no iluminados: cables, antenas; contrastar con HTAWS e imágenes certificadas.</li>
<li>Alternativas de desvío y combustible.</li>
<li>Coordinación previa con tierra: balizamiento, vehículos con luces fuera del perímetro.</li>
<li>Mínimos con NVG según lo aprobado (verificar MO).</li>
</ol>
${H.info("Dato a verificar", "<p>Las ilusiones y su nomenclatura figuran en el Helicopter Flying Handbook de la FAA y en el material EHEST (ver recursos); consultá su texto vigente.</p>")}`
    },
    {
      title: "Humo, agua, nieve y luz plana: casos de entorno especial",
      html: `
<h3>Whiteout atmosférico (luz plana)</h3>
<p>Con cielo cubierto y nieve, la luz difusa elimina sombras y contraste: el suelo y el cielo se confunden. El peligro es mayor cuando el piloto «ve» el terreno pero no distingue su pendiente ni su distancia. Recurso clásico: <strong>arrojar un objeto contrastante</strong> (marcador) o preparar la zona con referencias antes de aproximar.</p>
<h3>Agua</h3>
<p>Sobre agua calma no hay textura; con viento, el rotor genera rocío que equivale a una nube. La referencia debe ser instrumental (radioaltímetro, velocidad), con altura de decisión definida.</p>
<h3>Humo y ceniza</h3>
<p>Además de la visibilidad, las partículas afectan motores y filtros. En operaciones junto a incendios, la decisión es evitar la columna y revisar alternativas; no se resuelve con técnica de aterrizaje.</p>
<h3>Caso para análisis: AS350 sobre río helado (SKYbrary, 2015)</h3>
<p>La ficha de SKYbrary lo atribuye a desorientación espacial y whiteout de suelo sobre un río cubierto de hielo<sup>[2]</sup>. Preguntas: ¿qué referencia habría dado contraste?, ¿qué decisión previa evitaba la exposición?</p>
<h3>Aplicación a las zonas de Modena</h3>
<ul>
<li><strong>Río Negro:</strong> niebla de inversión térmica, engelamiento posible con hasta −10 °C y humedad alta; superficies con hielo o escarcha<sup>[1]</sup>.</li>
<li><strong>Neuquén:</strong> polvo en suspensión en temporadas secas; nieve en zonas altas en invierno.</li>
<li><strong>CABA:</strong> bruma, humo urbano y reflejos de luces en lluvia (sudestada).</li>
</ul>
${H.key("Idea central", "<p>En cada entorno especial el control crítico es el mismo: <strong>referencias instrumentales + decisión tomada antes + plan de salida</strong>.</p>")}`
    }
  ],
  quiz: [
    { q: "Los NVG tienen:", o: ["Campo visual de 120°, como la visión normal", "Campo visual restringido (~40°)", "Profundidad de campo perfecta", "Visión en colores reales"], a: 1, why: "El campo de unos 40° obliga a mover la cabeza para explorar." },
    { q: "Ante la falla de NVG en maniobra crítica:", o: ["Retirarlos con una mano sin soltar el control y pasar a otras referencias", "Continuar la maniobra sin cambios hasta completar el toque", "Bajar el colectivo de inmediato para apoyar en el suelo", "Pedir al tripulante que los ajuste mientras se mantiene estacionario"], a: 0, why: "El control de la aeronave se mantiene siempre; se retiran los NVG y se usan otras referencias." },
    { q: "Sobre agua en la noche, el riesgo principal es:", o: ["Exceso de contraste", "Pérdida de textura e ilusión de altura", "Brownout por arena de la costa", "Whiteout por espuma"], a: 1, why: "El agua calma no tiene textura y engaña sobre la altura." },
    { q: "La ilusión del “agujero negro” induce a:", o: ["Volar demasiado bajo en la aproximación", "Volar demasiado alto en la aproximación", "Girar hacia el lado de las luces", "Desacelerar de más antes del toque"], a: 0, why: "Sin referencias entre el helicóptero y las luces, el piloto percibe una senda más alta de lo real y baja de más." },
    { q: "Para evitar la autocinesis se recomienda:", o: ["Mirar fijo la luz para estabilizarla", "Apagar las luces de la cabina", "Escanear y no fijar la mirada en una luz", "Cerrar un ojo"], a: 2, why: "Fijar la vista en una luz en la oscuridad hace que parezca moverse; escanear evita la ilusión." },
    { q: "En el marcado nocturno de una LZ, la iluminación no debe:", o: ["Deslumbrar al piloto (anula los NVG)", "Marcar las esquinas de la zona", "Indicar la dirección del viento", "Estar ubicada en el perímetro"], a: 0, why: "Una luz apuntada al helicóptero satura los NVG y encandila; las balizas marcan el perímetro y el viento." },
    { q: "En whiteout por luz plana, un recurso útil es:", o: ["Aproximar más rápido para salir antes de la nieve", "Hacer un estacionario prolongado para asentar la nieve", "Elegir la zona de nieve más lisa y uniforme", "Contar con referencias o marcadores contrastantes en el suelo"], a: 3, why: "Con luz plana no se percibe la superficie: hacen falta referencias de contraste." }
  ],
  res: {
    refs: ["Modena CEAC. <em>Temario 01 — Piloto Aeroevacuador</em>, Módulo VIII (NVG), y <em>Contenido 01</em>, cap. de meteorología regional.", "SKYbrary. Ficha AS350, Rusia, 2015.", "FAA. <em>Helicopter Flying Handbook</em> (ilusiones visuales nocturnas)."],
    links: ["jst", "rega", "zermatt", "ehest1", "faaHFH", "nato", "dtic", "bell", "airbus", "skybrary"],
    videos: ["nvgRega", "nvgUse", "nvgRescue", "nvgTraining", "sdBlackHole", "whiteDeep"]
  }
});
