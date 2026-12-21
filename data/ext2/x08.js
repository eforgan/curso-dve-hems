AMPLIAR("m08", {
  chapters: [
    {
      title: "Ampliación: HTAWS, visión sintética y piloto automático en la práctica",
      html: `
<p>El boletín recomienda, en helicópteros equipados con piloto automático con funciones de ascenso vertical, “delegar la maniobra al sistema, reduciendo el riesgo de desestabilización” (JST, 2026, §5.4.1), y pide que el piloto conozca “sus sistemas de ayuda al vuelo y sus respuestas ante diferentes comandos” (§5.4.4). Este capítulo describe tres tecnologías y cómo se insertan —o no— en una operación DVE.</p>
<h3>HTAWS: una barrera contra el terreno, no contra el polvo</h3>
<p>El sistema de alerta y advertencia de terreno para helicópteros (HTAWS) compara la posición y la trayectoria con una base de datos de terreno y obstáculos y emite alertas sonoras y visuales (SKYbrary, «HTAWS»). En Estados Unidos es obligatorio en ambulancia aérea en helicóptero (14 CFR 135.605). Sirve sobre todo en ruta y en la aproximación, de noche o con mala visibilidad, para evitar el impacto contra el terreno en vuelo controlado. Sus límites en DVE son claros:</p>
<ul>
<li>En el aterrizaje en un sitio de escena, el helicóptero <em>quiere</em> acercarse al suelo: muchos sistemas tienen modos de baja altura o inhibición para no alertar en cada aterrizaje.</li>
<li>No conoce obstáculos que no están en la base de datos: cables nuevos, grúas, torres de iluminación de una cancha.</li>
<li>No ve la nube de polvo ni la deriva lateral de 2 m que termina en un vuelco.</li>
</ul>
<h3>Visión sintética: el terreno dibujado</h3>
<p>Los sistemas de visión sintética muestran en la pantalla una imagen del terreno generada desde la base de datos, con la trayectoria superpuesta. Ayudan a mantener la conciencia situacional de noche y en IMC, y son útiles en la recuperación de un IIMC porque dan un “horizonte” claro. Pero la imagen depende de la precisión de la base de datos y de la posición GNSS: no muestra la cancha real ni las personas que hay en ella. Para el último tramo del aterrizaje en polvo, la referencia sigue siendo el ADI, el radioaltímetro y lo que canta el monitor.</p>
<h3>Piloto automático: qué delegar y qué no</h3>
${H.key("Ejemplo trabajado: matriz de delegación (adaptar al AFCS y al RFM de cada aeronave)", `<table>
<tr><th>Fase</th><th>Delegar al sistema</th><th>Mantener en manos del piloto</th></tr>
<tr><td>Ruta nocturna</td><td>Actitud, rumbo y altitud</td><td>Supervisión meteorológica, decisión de desvío</td></tr>
<tr><td>Recuperación de IIMC</td><td>Nivelar y ascender con el modo previsto por el RFM</td><td>Verificar que el modo se activó; comunicar; navegar a altitud segura</td></tr>
<tr><td>Despegue de máxima performance en polvo</td><td>Ascenso vertical si el sistema lo tiene (JST §5.4.1)</td><td>Torque y límites de motor</td></tr>
<tr><td>Últimos pies del aterrizaje</td><td>Según el sistema, retención de actitud</td><td>Toque, control de deriva, decisión de aborto</td></tr>
</table>`)}
${H.warn("La trampa del modo", "<p>Muchos incidentes con automatización comienzan con la pregunta “¿qué está haciendo ahora?”. Antes de una aproximación DVE, el briefing debe decir qué modos estarán activos y qué se hará si el sistema se desconecta. La EHEST dedica su folleto HE 9 a este problema.</p>")}
<h3>Ejemplo: el radioaltímetro como instrumento de decisión</h3>
<p>A 30 kt sobre el suelo y 400 ft/min de descenso, el helicóptero baja unos 2 m por segundo. Entre el callout “50” y “20” del radioaltímetro pasan unos <strong>4,5 segundos</strong>. Ese es el tiempo real que tiene la tripulación para confirmar si hay referencias y decidir; por eso la decisión se toma en el briefing y en vuelo solo se ejecuta.</p>
<h3>Caso analizado: la tecnología que hubo y la que faltó</h3>
<p>En el suceso LQ-FKA, la tecnología que sí estaba —el indicador de momento de mástil— registró la excedencia del 109,3 % y permitió aplicar la inspección por aterrizaje brusco antes de volver a volar (JST, 2026, §4). Es un ejemplo de tecnología como barrera de <em>recuperación</em>: no evitó el evento, pero evitó que un daño oculto pasara al siguiente vuelo. Lo que faltó no era tecnológico: riego, procedimiento nocturno y comunicación. La lección para el piloto HEMS es no esperar de las ayudas lo que no pueden dar y no subestimar lo que sí dan.</p>`
    }
  ],
  quiz: [
    { q: "El HTAWS no protege contra:", o: ["El impacto contra terreno cartografiado en ruta", "Las montañas de la base de datos", "El vuelo controlado hacia el terreno de noche", "La deriva lateral dentro de una nube de polvo"], a: 3, why: "HTAWS protege contra el terreno conocido, no contra la deriva a baja altura dentro de la nube." },
    { q: "A 400 ft/min (unos 2 m/s), entre los callouts de 50 y 20 ft del radioaltímetro pasan aproximadamente:", o: ["30 segundos", "1 minuto", "0,5 segundos", "4,5 segundos"], a: 3, why: "30 ft ≈ 9 m; 9 m ÷ 2 m/s ≈ 4,5 s." },
    { q: "En LQ-FKA, el indicador de momento de mástil actuó como barrera de:", o: ["Prevención: evitó que se formara la nube de polvo", "Prevención: alertó al piloto antes del contacto", "Recuperación: permitió detectar el daño antes de volver a volar", "Mitigación: redujo la fuerza del impacto en el suelo"], a: 2, why: "No evitó el evento, pero permitió detectar la excedencia y evitar volver a volar con daño." }
  ],
  refs: ["SKYbrary. «Helicopter Terrain Awareness and Warning System (HTAWS)».", "14 CFR 135.605 (HTAWS en ambulancia aérea en helicóptero).", "EASA/EHEST. Folleto HE 9 «Automation and Flight Path Management».", "JST (2026). Boletín DVE, §4, §5.4.1 y §5.4.4."],
  links: ["skyHTAWS", "airbusTAWS", "ehest9", "ecfr135L"],
  videos: ["heliTAWS", "g500hNight"]
});
