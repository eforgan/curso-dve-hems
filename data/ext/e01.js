COURSE.extend("m01", {
  chapters: [
    {
      title: "Explicación ampliada: cómo el cerebro se equivoca sin referencias",
      html: `
<p>La orientación espacial se sostiene en tres sistemas que el cerebro integra: <strong>visión</strong> (el más confiable y dominante), <strong>vestibular</strong> (oído interno: canales semicirculares para rotación y otolitos para aceleración lineal) y <strong>propioceptivo</strong> (presión en el asiento, tensión muscular). Cuando la visión desaparece, el cerebro queda con dos sistemas que <em>no fueron diseñados para volar</em>.</p>
<h3>Por qué los canales semicirculares engañan</h3>
<p>Los canales detectan <em>cambios</em> de velocidad angular, no la rotación constante. Tras unos 10–20 segundos de giro sostenido, el fluido se iguala con el canal y el cerebro deja de sentir giro; al nivelar, se siente un giro en sentido contrario. Es el mecanismo de la <strong>espiral de la muerte</strong> y de las “<em>leans</em>” (sensación de inclinación falsa tras una actitud que se corrige lentamente, por debajo del umbral de detección de ~2–3 °/s).</p>
${H.call("Ejemplo: viraje suave con tasa de alabeo menor al umbral\n→ el cerebro no percibe la inclinación\n→ al nivelar rápido, siente inclinación al lado contrario\n→ el piloto 'corrige' y vuelve a inclinar la aeronave.")}
<h3>Ilusión somatogravítica y el “agujero negro”</h3>
<p>Los otolitos no distinguen entre aceleración lineal y gravedad. Una aceleración hacia adelante se siente como inclinación hacia arriba (nariz arriba); por eso, al <em>acelerar</em> en un despegue sin referencias, el piloto puede empujar el cíclico adelante y descender (ilusión somatogravítica). El “agujero negro” (aproximación sobre terreno sin luces hacia un sitio iluminado) induce a volar demasiado bajo. Ambas son relevantes para HEMS nocturno.</p>
<h3>Ejemplo trabajado: ¿cuánto tiempo hay para recuperar?</h3>
<p>Con una actitud de 20° de alabeo y 3 °/s adicionales sin que el piloto lo advierta, en 7 s se acumulan 21° extra. Esa es la magnitud con que una desorientación leve puede dejar la aeronave en una actitud inusual antes de que se note.</p>
<h3>Qué hacer: lo que dicen las fuentes</h3>
<ul>
<li><strong>Confiar en los instrumentos</strong>, no en las sensaciones: es el punto central de EHEST y de los programas de entrenamiento<sup>[1]</sup>.</li>
<li>Prevenir con un <strong>scan instrumental</strong> sostenido durante todo el despegue/aterrizaje nocturno y en DVE.</li>
<li><strong>Anticipar la sorpresa</strong>: briefing de “qué hago si pierdo las referencias”<sup>[2]</sup>.</li>
</ul>
${H.warn("Cuidado con el automatismo", "<p>En un evento real la sorpresa y el estrés reducen la capacidad cognitiva. Lo que no se entrenó hasta el automatismo no suele aparecer bajo estrés. Por eso la teoría debe acompañarse de práctica (simulador).</p>")}`
    },
    {
      title: "Casos analizados: desorientación espacial en HEMS",
      html: `
<h3>S-76B en Los Ángeles (NTSB/AAR-21/01)</h3>
<p>El NTSB determinó como causa probable la decisión del piloto de continuar el vuelo VFR hacia IMC, lo que condujo a desorientación espacial y pérdida de control; entre los factores contribuyentes citó una supervisión de SMS inadecuada del operador<sup>[3]</sup>. Es un caso paradigmático: <em>una decisión previa</em> (continuar) generó el escenario en que los sentidos engañan.</p>
<h3>R44 en el lago Ranco, Chile (06/02/2024)</h3>
<p>El helicóptero que pilotaba el expresidente Sebastián Piñera cayó al lago a unos 172 m del punto de despegue. Según la DGAC de Chile, el parabrisas se empañó de golpe por dentro (<em>flash fogging</em>) durante el ascenso inicial: el piloto perdió las referencias visuales <strong>desde el interior de la cabina</strong>, con buen tiempo afuera, y entró en un descenso que no percibió. Muestra que el DVE no siempre viene del exterior. Ficha completa al final del módulo.</p>
<h3>Lecciones comunes a los casos IIMC/desorientación</h3>
<table>
<tr><th>Patrón</th><th>Qué se observa</th><th>Contramedida</th></tr>
<tr><td>Continuar hacia mal tiempo (“get-there-itis”)</td><td>Se acepta una degradación progresiva</td><td>Disparadores de decisión temprana y cultura de no-castigo</td></tr>
<tr><td>Tripulación única, sin ayudas</td><td>Sin respaldo para detectar la pérdida de control</td><td>Callouts, AFCS, segundo tripulante, TEM</td></tr>
<tr><td>Falta de práctica instrumental</td><td>Retraso en transicionar a instrumentos</td><td>Entrenamiento recurrente en simulador</td></tr>
<tr><td>Presión de misión</td><td>Se prioriza el paciente</td><td>“Ninguna emergencia médica justifica una segunda emergencia aeronáutica”</td></tr>
</table>
${H.info("Actividad", "<p>Leer el resumen del caso en el informe NTSB/AAR-21/01 y completar una línea de tiempo con tres columnas: <em>información disponible</em>, <em>decisión tomada</em>, <em>alternativa segura</em>.</p>")}`
    }
  ],
  quiz: [
    { q: "Los canales semicirculares del oído interno detectan principalmente:", o: ["Cambios de velocidad angular, no la rotación constante", "La aceleración lineal y la dirección de la gravedad", "La altura sobre el terreno y la velocidad vertical", "Cualquier rotación, aunque sea constante y prolongada"], a: 0, why: "En una rotación constante el líquido del canal se estabiliza y la sensación desaparece; las aceleraciones lineales las detectan los otolitos." },
    { q: "La ilusión somatogravítica en una aceleración sin referencias induce a:", o: ["Sentir nariz arriba y empujar el cíclico, descendiendo", "Sentir nariz abajo y tirar del cíclico, ascendiendo", "Sentir un alabeo y corregir con el cíclico lateral", "Sentir que se desacelera y aumentar la potencia"], a: 0, why: "La aceleración hacia adelante se percibe como cabeceo hacia arriba y el piloto tiende a bajar la nariz." },
    { q: "El NTSB atribuyó el accidente del S-76B de Los Ángeles a:", o: ["Una falla de motor en ascenso con niebla en la zona", "Hielo en el rotor principal al cruzar una capa de nubes", "Decisión de continuar VFR hacia IMC con desorientación espacial", "Una colisión con cables en ruta a baja altura"], a: 2, why: "El piloto continuó en condiciones que empeoraban, entró en nubes y se desorientó." },
    { q: "La mejor defensa ante la desorientación es:", o: ["Confiar en las sensaciones si coinciden con lo que se ve", "Confiar en los instrumentos, con práctica previa", "Mover la cabeza para recuperar la orientación", "Aumentar la velocidad para estabilizar"], a: 1, why: "Los instrumentos son fiables cuando el cuerpo no lo es, y la práctica previa permite usarlos con rapidez." }
  ],
  res: {
    refs: [
      "EHEST (2015). <em>Helicopter Safety Team: material de entrenamiento sobre IIMC y desorientación espacial</em>.",
      "FAA. <em>Helicopter Flying Handbook</em> (FAA-H-8083-21), capítulos de fisiología y desorientación.",
      "NTSB (2021). <em>Aircraft Accident Report NTSB/AAR-21/01</em>, S-76B, Calabasas, California."
    ],
    links: ["ehest1", "easaUIMC", "faaHFH", "ntsbS76", "ntsbAAR2101", "faasafety", "skyRisk", "iaaLeaflet", "asrs", "chirp"],
    videos: ["sdOverview", "sdIceflags", "sdLeans", "sdSomato", "sdBlackHole", "sdTypes", "sdCockpit"]
  }
});
