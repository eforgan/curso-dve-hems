COURSE.extend("m02", {
  chapters: [
    {
      title: "Explicación ampliada: por qué el rotor levanta la nube",
      html: `
<p>El rotor acelera aire hacia abajo; ese flujo (la <em>velocidad inducida</em>) golpea el suelo y se expande radialmente, arrastrando partículas. La intensidad depende de la <strong>carga de disco</strong> y del peso: a mayor empuje por área, mayor velocidad del flujo.</p>
<h3>Ejemplo trabajado: velocidad inducida en estacionario</h3>
<p>Con la teoría del momento: <em>v = √(T / (2ρA))</em>. Para una masa de 2.250 kg, rotor de 10,69 m de diámetro y densidad 1,225 kg/m³:</p>
${H.call("T = 2.250 × 9,81 ≈ 22.070 N\nA = π × (10,69/2)² ≈ 89,7 m²\nv = √(22.070 / (2 × 1,225 × 89,7)) ≈ √100,4 ≈ 10 m/s (≈ 20 kt)")}
<p>Un flujo de aproximadamente 10 m/s, más la turbulencia en el suelo, basta para levantar partículas finas. (El material de EHEST menciona «10 m/s (1.000 ft/min)»: son dos magnitudes distintas, ya que 10 m/s ≈ 1.970 ft/min; se cita aquí con el valor consistente.)</p>
<h3>Efecto de la densidad de altitud</h3>
<p>A mayor altitud y temperatura, la densidad baja: para el mismo empuje la velocidad inducida <em>aumenta</em>, y la potencia necesaria también. En Neuquén en verano, el mismo peso exige más potencia que en CABA en invierno; esto reduce el margen para técnicas de estacionario.</p>
<h3>Vuelco dinámico: geometría simplificada</h3>
<p>Si el patín apoya y la aeronave pivotea, la línea de acción del peso sale de la base de apoyo cuando el ángulo supera el valor crítico (del orden de 13–17° según EHEST, y más de 30° para vuelco estático). Ilustración: para un centro de gravedad a 1,3 m de altura y un patín a 1,0 m del eje, tan θ = 1,0/1,3 → θ ≈ 38° (estático). El vuelco dinámico ocurre a un ángulo mucho menor porque el pivote cambia el momento y el rotor sigue generando empuje.</p>
${H.key("Recuperación del vuelco dinámico", "<p>Bajar el colectivo de forma suave y rápida; <strong>no</strong> aplicar cíclico opuesto brusco. Reducir el empuje reduce el momento de vuelco.</p>")}
<h3>VRS y LTE: datos de referencia</h3>
<ul>
<li><strong>VRS</strong>: descenso &gt; 500 ft/min, velocidad &lt; 30 kt y potencia aplicada; recuperación con cíclico adelante hasta unos 40 kt<sup>[1]</sup>.</li>
<li><strong>LTE</strong>: pedal opuesto completo, actitud acelerativa y reducir potencia<sup>[1][2]</sup>.</li>
</ul>
<p>El caso del S-92 de Halifax (2019) muestra cómo un DVE puede conducir a un VRS cuando se pierde el control del estado de energía<sup>[3]</sup>.</p>`
    },
    {
      title: "Casos analizados: brownout con vuelco (Cibecue, LQ-FKA)",
      html: `
<h3>Cibecue, Arizona</h3>
<p>En un aterrizaje en un campo de béisbol de tierra, el piloto encontró polvo en la aproximación; al descender, la nube lo envolvió y la aeronave terminó volcando. Ilustra que <em>conocer el sitio no evita el brownout</em> y que la altura de decisión debe definirse antes<sup>[4]</sup>.</p>
<h3>LQ-FKA (BK117, Argentina)</h3>
<p>El análisis de la JST destacó omisiones en la planificación (sin riego, sin análisis del fenómeno, sin procedimiento nocturno), un señalero con capacitación limitada y comunicaciones insuficientes<sup>[5]</sup>. Es una cadena de <em>controles ausentes</em>, no de un único error de pilotaje.</p>
${H.info("Pregunta guía", "<p>¿Qué control —de los seis del Bowtie de M13— habría interrumpido cada caso?</p>")}`
    }
  ],
  quiz: [
    { q: "La velocidad inducida en estacionario aumenta cuando:", o: ["Disminuye el peso de la aeronave", "Aumenta la densidad del aire (aire frío)", "Se reduce la carga del disco del rotor", "Aumenta la altitud densidad (a igual empuje)"], a: 3, why: "Con aire menos denso, el rotor debe acelerar más el aire para dar el mismo empuje." },
    { q: "Ante un vuelco dinámico, la acción prioritaria es:", o: ["Aplicar cíclico opuesto en forma brusca", "Bajar el colectivo con suavidad y rapidez", "Subir el colectivo para despegar el patín apoyado", "Aplicar pedal a fondo hacia el lado del vuelco"], a: 1, why: "Bajar colectivo quita el empuje que alimenta el vuelco; el cíclico opuesto no alcanza una vez pasado el ángulo crítico." },
    { q: "Recuperación de VRS:", o: ["Subir el colectivo para frenar el descenso", "Cíclico adelante hasta unos 40 kt", "Cíclico atrás para reducir la velocidad", "Pedal a fondo para salir de la columna"], a: 1, why: "Ganar velocidad saca al rotor de su propia corriente descendente; subir colectivo agrava la condición." },
    { q: "El caso LQ-FKA muestra principalmente:", o: ["Un único error de pilotaje en el momento del toque", "Una falla mecánica no detectada en el mantenimiento", "Una cadena de controles ausentes en la planificación y el apoyo", "Meteorología adversa que no se informó al piloto"], a: 2, why: "Sin riego, sin procedimiento nocturno y con un señalero poco capacitado: varios controles faltantes, no un solo error." }
  ],
  res: {
    refs: [
      "EHEST. <em>HE1: Helicopter Aerodynamics and Operational Hazards (VRS, LTE, rollover)</em>.",
      "EASA. <em>Safety Information: Loss of Tail Rotor Effectiveness</em>.",
      "SKYbrary / TSB Canadá A19A0055 (S-92, Halifax, 2019).",
      "NTSB. Caso de Cibecue, Arizona, según el material del curso (verificar el informe original).",
      "JST (2026). <em>Boletín Helicópteros: entornos visuales degradados</em>, §4 LQ-FKA."
    ],
    links: ["ehest1", "ehest2", "easaLTE", "faaHFH", "skyS92", "skyTSB", "ntsb", "jstLQFKA", "jst", "vertBrown", "wikiBrown"],
    videos: ["rollDyn", "rollUnder", "rollAnatomy", "rollDemo", "rollGround", "vrsAvoid", "vrsVuichard", "vrsSettle", "lteExpl", "lteLesson"]
  }
});
