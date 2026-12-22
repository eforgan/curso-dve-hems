COURSE.extend("m05", {
  chapters: [
    {
      title: "Explicación ampliada: las tres técnicas de aterrizaje, paso a paso",
      html: `
<p>El boletín de la JST describe tres técnicas para aterrizar en suelo suelto. La idea común es <strong>mantener la nube detrás o debajo</strong> de la aeronave o reducir al mínimo el tiempo en que la aeronave está dentro de ella<sup>[1]</sup>.</p>
<table>
<tr><th>Técnica</th><th>Secuencia resumida</th><th>Ventaja</th><th>Limitación</th></tr>
<tr><td><strong>Aterrizaje con corrida</strong></td><td>Aproximación con velocidad, toque con avance, deslizamiento hasta detenerse</td><td>La nube queda atrás; sin estacionario</td><td>Requiere superficie larga, plana y limpia; con patines, riesgo de vuelco dinámico</td></tr>
<tr><td><strong>Aproximación alta y toque</strong></td><td>Aproximar a ~200–250 ft con 300–400 ft/min y velocidad de traslación; tocar con avance mínimo</td><td>Exposición breve; nube detrás</td><td>Exige potencia y espacio de aproximación</td></tr>
<tr><td><strong>Estacionario alto y descenso vertical</strong></td><td>Estacionar a más de 100 ft; descender a menos de 300 ft/min</td><td>Útil en zonas confinadas</td><td>Mayor exposición; mayor potencia; nube envuelve</td></tr>
</table>
<h3>Ejemplo trabajado: ventana de decisión</h3>
<p>Aproximación alta, 350 ft/min y 40 kt: ángulo de ~4,9°, 250 ft → 43 s y ≈ 880 m de recorrido (ver M0). Si la nube aparece a 20 ft, quedan ~3,4 s: el plan debe prever <em>continuar con el régimen controlado</em> (si el sitio y la actitud lo permiten) o <em>ascender por instrumentos</em> (si hay espacio libre y se cruzó la altura de decisión).</p>
<h3>Criterio de elección</h3>
<ol>
<li>¿Hay superficie dura, limpia y larga? → corrida (con ruedas).</li>
<li>¿Hay espacio de aproximación y potencia? → alta y toque.</li>
<li>¿Zona confinada? → estacionario alto + descenso vertical, con altura de decisión estricta y plan de aborto.</li>
</ol>
${H.key("Callouts de cabina (propuesta didáctica)", "<p>Altura (“100, 80, 60…”), deriva (“derecha 2”), y <strong>“PERDIDA VISUAL, INSTRUMENTOS”</strong> como señal de transición. Definirlos en el briefing.</p>")}
${H.warn("Verificar con el RFM", "<p>Velocidades, regímenes y alturas del boletín son valores de referencia; los límites de la aeronave (H-V, potencia, tren) los fija el RFM.</p>")}`
    },
    {
      title: "Casos analizados: Cibecue y Big Trout Lake",
      html: `
<p>Ambos casos muestran la <strong>zona de mayor exposición</strong>: los últimos 10–20 ft antes del toque. En Cibecue (suelo de tierra) la nube llegó cerca del suelo<sup>[2]</sup>; en Big Trout Lake (nieve) el whiteout eliminó el contraste<sup>[2]</sup>. En ambos, una <em>aproximación alta con descenso controlado a baja velocidad de traslación</em> o una técnica con velocidad habría reducido la exposición.</p>
${H.info("Reflexión", "<p>¿Qué técnica elegirías en cada caso? ¿Qué dato adicional necesitarías (viento, potencia, espacio)?</p>")}`
    }
  ],
  quiz: [
    { q: "El objetivo común de las técnicas de aterrizaje en DVE es:", o: ["Aterrizar lo más lento posible para controlar el toque", "Hacer el estacionario lo más bajo posible sobre el punto", "Aterrizar siempre en vertical para no derivar", "Mantener la nube detrás o reducir al mínimo el tiempo dentro de ella"], a: 3, why: "Todas las técnicas buscan lo mismo: no quedar envuelto en la nube, o estar el menor tiempo posible." },
    { q: "La técnica con corrida es más apropiada con:", o: ["Ruedas, sobre superficie dura, limpia y larga", "Patines, sobre terreno irregular y blando", "Ruedas, sobre terreno blando o con pastizal", "Patines, en áreas confinadas con obstáculos"], a: 0, why: "La corrida necesita espacio y una superficie firme para no enganchar el tren." },
    { q: "En la aproximación alta, los valores de referencia del boletín son:", o: ["50–100 ft y 600–800 ft/min", "500 ft y 100–200 ft/min", "100 ft y menos de 300 ft/min", "200–250 ft y 300–400 ft/min"], a: 3, why: "Los valores de 100 ft y menos de 300 ft/min corresponden al estacionario alto, no a la aproximación alta." },
    { q: "El estacionario alto con descenso vertical implica:", o: ["Menor exposición y menor potencia", "Ninguna nube durante el descenso", "Mayor exposición y mayor potencia", "Menor potencia que una aproximación normal"], a: 2, why: "El estacionario fuera de efecto suelo exige más potencia, y el descenso vertical deja la nube debajo y alrededor más tiempo." }
  ],
  res: {
    refs: ["JST (2026). Boletín DVE, §5.3.", "NTSB. Expediente LAX04LA285 (Cibecue, 2004).", "TSB de Canadá. Informe A95C0026 (Big Trout Lake, 1995)."],
    links: ["jst", "ehest1", "vertAP", "vertBrown", "faaHFH", "nato", "dtic", "ntsb"],
    videos: ["brownExplained", "brownDust", "brownManage", "brownBOWO", "brown3DLZ", "brownAnti", "whiteLanding", "whiteDeep"]
  }
});
