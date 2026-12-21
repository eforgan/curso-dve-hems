COURSE.extend("m03", {
  chapters: [
    {
      title: "Explicación ampliada: leer un sitio como lo haría un auditor",
      html: `
<p>El boletín de la JST organiza los factores externos en cuatro grupos: <strong>terreno</strong> (tipo de suelo, humedad, pendiente), <strong>diseño de la zona</strong> (tamaño, obstáculos, señalización), <strong>meteorología</strong> (viento, luz, temperatura) y <strong>aeronave</strong> (carga de disco, configuración)<sup>[1]</sup>. Cada uno modifica la probabilidad y la severidad de una nube.</p>
<table>
<tr><th>Factor</th><th>Pregunta práctica</th><th>Efecto en DVE</th></tr>
<tr><td>Granulometría y humedad</td><td>¿Polvo fino, seco, o grava/barro?</td><td>Más fino y seco = nube más densa y persistente</td></tr>
<tr><td>Viento</td><td>¿Hay viento que barra la nube?</td><td>Viento calmo la deja sobre la aeronave; viento fuerte la desplaza</td></tr>
<tr><td>Tamaño y obstáculos</td><td>¿Hay espacio para abortar?</td><td>Zona confinada: poca opción tras perder la visual</td></tr>
<tr><td>Contraste y luz</td><td>¿Sol bajo, nieve, sin texturas?</td><td>Whiteout por luz plana</td></tr>
<tr><td>Potencia</td><td>¿Alcanza para la técnica elegida?</td><td>Limita estacionario alto</td></tr>
</table>
<h3>Ejemplo trabajado: decidir entre dos sitios</h3>
<p>Sitio A: tierra suelta, calma, 25×25 m. Sitio B: grava compactada a 300 m, viento 10 kt, 40×40 m. La elección B reduce la probabilidad de nube y mejora el escape; el costo es un traslado de 300 m del paciente. Es una decisión de gestión de riesgo que debe documentarse.</p>
<h3>Contexto Modena HEMS</h3>
<p>En Neuquén y Río Negro predominan suelos finos y secos y vientos fuertes; en CABA, sitios urbanos con residuos. Los controles correspondientes se encuentran en M13.</p>
${H.info("Casos para contrastar", "<p>En Cibecue el campo era de tierra; en LQ-FKA el campo de fútbol de tierra no había sido regado; en ambos casos, el sitio fue un factor determinante<sup>[1]</sup>.</p>")}`
    }
  ],
  quiz: [
    { q: "Los cuatro grupos de factores externos del boletín son:", o: ["Terreno, diseño de la zona, meteorología y aeronave", "Pista, torre de control, radar y meteorología", "Paciente, médico, piloto y personal en tierra", "Peso, combustible, hora del día y altitud"], a: 0, why: "Son los factores del entorno que el boletín pide evaluar antes de operar." },
    { q: "Un suelo fino y seco con viento calmo implica:", o: ["Mayor probabilidad de nube persistente", "Menor probabilidad de nube porque no hay ráfagas", "Una nube breve que se disipa en segundos", "Mejor visibilidad porque el flujo es simétrico"], a: 0, why: "Suelo fino y seco aporta partículas; sin viento, la nube queda sobre el helicóptero." },
    { q: "Elegir un sitio alternativo de grava compactada a 300 m es:", o: ["Un error, porque aleja el helicóptero del paciente", "Algo que no requiere registro", "Una decisión de gestión de riesgo que debe documentarse", "Una maniobra prohibida en HEMS"], a: 2, why: "Elegir un sitio menos propenso al brownout es una mitigación válida y debe quedar registrada." }
  ],
  res: {
    refs: ["JST (2026). <em>Boletín: Helicópteros: entornos visuales degradados</em>, §3 y §5.2."],
    links: ["jst", "jstRepo", "ehest1", "faaHFH", "ntsb", "vertBrown", "dtic", "nato"],
    videos: ["hemsWeather", "hemsTool", "lzAMOA", "lzScene", "lzBasics", "lzNW", "lzFull", "brownAnti"]
  }
});
