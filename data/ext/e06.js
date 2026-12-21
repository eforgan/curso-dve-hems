COURSE.extend("m06", {
  chapters: [
    {
      title: "Explicación ampliada: despegar sin quedarse dentro de la nube",
      html: `
<p>Al despegar, la nube se genera al aumentar potencia cerca del suelo. El objetivo es <strong>salir de ella antes de perder referencias y mantener control instrumental</strong>. El boletín distingue tres técnicas<sup>[1]</sup>:</p>
<table>
<tr><th>Técnica</th><th>Idea</th><th>Condición</th></tr>
<tr><td>Despegue de máxima performance</td><td>Ascenso vertical/pronunciado hasta superar la nube, con referencia instrumental</td><td>Potencia suficiente, espacio libre arriba</td></tr>
<tr><td>Despegue con velocidad</td><td>Acelerar en efecto suelo y pasar a ascenso</td><td>Espacio frontal libre, sin obstáculos</td></tr>
<tr><td>Despegue rodado</td><td>Acelerar rodando antes de elevarse (con ruedas)</td><td>Superficie dura, limpia y larga</td></tr>
</table>
<h3>Ejemplo trabajado: potencia y margen</h3>
<p>El estacionario fuera de efecto suelo (HOGE) exige más potencia que dentro (HIGE). Si la tabla del RFM indica que a la densidad de altitud del día solo se alcanza HIGE, la técnica vertical de máxima performance <em>no está disponible</em>: se elige despegue con velocidad o se reduce el peso. Esta verificación forma parte del Go/No-Go (M13).</p>
<h3>Uso de instrumentos</h3>
<p>Desde el inicio del despegue: referencia a actitud, rumbo y velocidad vertical; el copiloto/ATO avisa altura y deriva. Si se pierden las claves, <strong>continuar la maniobra por instrumentos</strong> (no abortar al suelo sin referencia).</p>
${H.warn("Despegue rodado y patines", "<p>El despegue rodado del boletín no es una técnica para helicópteros con patines sobre terreno irregular: riesgo de vuelco dinámico.</p>")}`
    },
    {
      title: "Caso analizado: AS350 en Rusia (2015) y despegue",
      html: `
<p>La ficha de SKYbrary sobre un AS350 en Rusia (2015) atribuye el accidente a desorientación espacial y whiteout de suelo<sup>[2]</sup>. Lección para el despegue: la <strong>fase más vulnerable</strong> es el momento en que el piloto, sin referencias, intenta ganar altura sin instrumentos; el entrenamiento debe asegurar la transición inmediata al instrumental.</p>`
    }
  ],
  quiz: [
    { q: "Si el RFM indica potencia solo para HIGE, la técnica vertical de máxima performance:", o: ["No está disponible", "Está disponible si se reduce la velocidad", "Es la técnica recomendada", "Está disponible si hay viento de frente"], a: 0, why: "La técnica vertical exige potencia para estacionario fuera de efecto suelo (HOGE)." },
    { q: "Si se pierden las claves visuales durante el despegue:", o: ["Abortar al suelo sin referencias", "Mantener el estacionario hasta que se disipe la nube", "Continuar por instrumentos", "Girar para buscar referencias"], a: 2, why: "Dentro de la nube no hay referencias para volver al suelo: se continúa el perfil por instrumentos." },
    { q: "El despegue rodado requiere:", o: ["Ruedas y superficie dura, limpia y larga", "Patines y terreno blando", "Ruedas y cualquier terreno", "Patines y superficie de hormigón"], a: 0, why: "Igual que la corrida: requiere tren de ruedas y una superficie firme y despejada." }
  ],
  res: {
    refs: ["JST (2026). Boletín DVE, §5.4.", "SKYbrary. Ficha AS350, Rusia, 2015."],
    links: ["jst", "ehest1", "faaHFH", "vertAP", "nato", "skybrary", "airbus", "bell"],
    videos: ["brownBOWO", "brown3DLZ", "brownCH53", "whiteH125", "whiteEH101", "iimcAvoidTO"]
  }
});
