COURSE.extend("m08", {
  chapters: [
    {
      title: "Explicación ampliada: ayudas tecnológicas y sus límites",
      html: `
<p>Las ayudas (AFCS/piloto automático, HTAWS, radioaltímetro, EFB, sistemas de visión) <strong>reducen la carga de trabajo, pero no eliminan el riesgo</strong>. Cada ayuda tiene límites de cobertura, de modos y de altura mínima.</p>
<table>
<tr><th>Sistema</th><th>Qué aporta en DVE</th><th>Límite típico</th></tr>
<tr><td>AFCS / SAS</td><td>Retención de actitud, ayuda en IIMC y en descenso</td><td>Modos y alturas mínimas según RFM</td></tr>
<tr><td>Radioaltímetro</td><td>Referencia de altura precisa</td><td>Altura de decisión, no horizonte</td></tr>
<tr><td>HTAWS</td><td>Alerta de terreno/obstáculos</td><td>Base de datos; no incluye obstáculos no relevados<sup>[1]</sup></td></tr>
<tr><td>Imágenes certificadas / Panomax</td><td>Estado visual del sitio hace minutos</td><td>Solo en sitios con cámara</td></tr>
<tr><td>EFB</td><td>Meteorología y cálculo de performance</td><td>Dependencia de datos y conectividad</td></tr>
</table>
<h3>Ejemplo trabajado: radioaltímetro como disparador</h3>
<p>Si el briefing define altura de decisión 20 ft, el callout “20” del radioaltímetro (o ATO) marca el punto de no retorno: por debajo, se continúa el descenso controlado; por encima, se asciende por instrumentos. Es un <em>control crítico</em> (M13).</p>
${H.warn("Confianza excesiva", "<p>El uso de automatización sin entender sus modos puede ser un factor de riesgo. El entrenamiento debe incluir fallas de la ayuda y vuelo manual.</p>")}`
    }
  ],
  quiz: [
    { q: "El HTAWS puede no alertar sobre:", o: ["Terreno cartografiado en ruta", "Montañas incluidas en la base de datos", "Elevaciones del terreno de noche", "Obstáculos no relevados en su base de datos"], a: 3, why: "HTAWS alerta según su base de datos: lo que no está relevado, como cables o estructuras nuevas, no lo detecta." },
    { q: "Una ayuda automática en DVE:", o: ["Reduce la carga de trabajo pero no elimina el riesgo", "Elimina el riesgo de brownout si se usa bien", "Reemplaza el entrenamiento manual del piloto", "No sirve en DVE porque pierde las referencias"], a: 0, why: "La automatización ayuda, pero exige monitoreo y no reemplaza la técnica ni el entrenamiento." },
    { q: "La altura de decisión puede marcarse con:", o: ["Altímetro barométrico sin ajustar", "Tiempo transcurrido desde el inicio del descenso", "Estimación visual del piloto", "Radioaltímetro o callout del ATO"], a: 3, why: "Una referencia objetiva y anunciada evita que la decisión dependa de la percepción en la nube." }
  ],
  res: {
    refs: ["Modena CEAC. <em>Contenido 01</em>, módulos II y VII (HTAWS, imágenes certificadas).", "Manuales de vuelo (RFM) de cada aeronave."],
    links: ["jst", "airbusIIMC", "bellIIMC", "faaHFH", "easaEAR", "skybrary", "airbus", "bell"],
    videos: ["unusual", "unusual2", "iimcAirbus", "iimcRecover", "nvgUse"]
  }
});
