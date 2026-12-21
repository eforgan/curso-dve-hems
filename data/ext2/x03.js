AMPLIAR("m03", {
  chapters: [
    {
      title: "Ampliación: los cuatro factores externos con ejemplos medibles",
      html: `
<p>El boletín de la JST agrupa los factores externos del brownout en cuatro familias —terreno, diseño de la zona, meteorología y configuración de la aeronave— y aclara que, aunque “en muchos casos no pueden modificarse durante el transcurso de la operación, deben ser considerados en la etapa de planificación y evaluación de riesgos previos al vuelo” (JST, 2026, §3). Este capítulo convierte cada familia en preguntas que se pueden responder con datos antes de despegar o durante el reconocimiento.</p>
<table>
<tr><th>Factor (JST §3)</th><th>Pregunta concreta</th><th>Dato o fuente</th><th>Señal de alerta</th></tr>
<tr><td>Terreno</td><td>¿El suelo es fino, seco y suelto? ¿Hubo corte de pasto o arado reciente?</td><td>Conocimiento local, fotos del lugar, informe del personal de tierra</td><td>Tierra arada, cancha de tierra, banquina de ruta, pasto recién cortado</td></tr>
<tr><td>Diseño de la zona</td><td>¿Hay tratamiento contra polvo? ¿Obstáculos perimetrales que obliguen a una aproximación empinada?</td><td>Registro de sitios del operador, reconocimiento alto</td><td>Alambrados, torres de iluminación y árboles alrededor de un área chica</td></tr>
<tr><td>Meteorología</td><td>¿Humedad relativa baja? ¿Viento calmo? ¿Sol intenso? ¿Llovió en las últimas 48 h?</td><td>METAR/TAF, estaciones automáticas, consulta a tierra</td><td>Humedad menor al 30 %, viento calmo, temporada seca del norte argentino</td></tr>
<tr><td>Aeronave</td><td>¿Qué carga del disco y qué altura de rotor de cola tiene? ¿Tren de patines o de ruedas?</td><td>RFM, módulo 2 del curso</td><td>Alto peso, día caluroso, potencia justa para estacionario fuera de efecto suelo</td></tr>
</table>
<h3>Ejemplo trabajado: ¿cuánta agua hace falta para regar un sitio?</h3>
<p>El boletín menciona el humedecimiento como técnica eficaz “para reducir temporalmente la dispersión de partículas”, condicionada “por la disponibilidad de agua y la logística operativa del lugar” (JST, 2026, §5.2). Una cuenta rápida ayuda a pedir algo realista a los bomberos:</p>
${H.key("Cálculo de riego (valores didácticos, ajustar a la experiencia local)", `<ul>
<li>Área de toque más margen: 30 m × 30 m = <strong>900 m²</strong>.</li>
<li>Riego superficial de 1 a 2 litros por m² (equivale a 1–2 mm de lluvia): <strong>900 a 1 800 litros</strong>.</li>
<li>Una autobomba urbana típica lleva varios miles de litros: alcanza para regar el centro del área y una franja en la dirección de aproximación.</li>
<li>Con calor y viento, el efecto puede durar poco: pedir el riego cuando la aeronave está en camino, no media hora antes.</li>
</ul>
<p>Si no hay agua, la alternativa es elegir otro sitio (asfalto, pasto alto y verde, playón de hormigón) aunque esté algo más lejos del paciente.</p>`)}
<h3>Tamaño del sitio: lo que se ve a 500 ft no es lo que se tiene a 5 ft</h3>
<p>El boletín advierte que “las dimensiones de la zona de aterrizaje pueden resultar suficientes cuando la aeronave se encuentra, por ejemplo, por encima de 500 ft y se tiene una visión limpia del lugar”, pero al ingresar en el brownout “la pérdida de referencias externas puede dificultar la percepción de los límites de la zona y la identificación de obstáculos” (JST, 2026, §2.2). Muchas guías de servicios aeromédicos recomiendan, para sitios de escena diurnos, un área despejada del orden de 30 m × 30 m (100 ft × 100 ft), y más de noche. En DVE conviene sumar margen: una deriva inadvertida de 2 a 3 m dentro de la nube consume buena parte del margen lateral de un área de 20 m.</p>
${H.info("Regla práctica del curso (propuesta didáctica)", "<p>Si el área disponible no permite una aproximación con velocidad y ángulo tendido por la dirección de menor obstáculo, el sitio no es apto para DVE aunque sea apto para un aterrizaje normal. Buscar otro sitio o pedir preparación.</p>")}
<h3>Caso analizado: la cancha de fútbol de Villa Ojo de Agua</h3>
<p>El sitio del suceso LQ-FKA era “una cancha de fútbol”, con “superficie de tierra con sectores parcialmente cubiertos de pasto, delimitada por un alambrado perimetral y equipada con torres de iluminación nocturna” (JST, 2026, §4). Apliquemos la tabla anterior:</p>
<ul>
<li><strong>Terreno:</strong> tierra con pasto parcial, sin riego previo. Alto potencial de polvo.</li>
<li><strong>Diseño:</strong> alambrado y torres de iluminación que condicionan la senda y el área útil. La investigación consideró adecuada la decisión de continuar el descenso “en función de la presencia de obstáculos en la zona de aterrizaje”: abortar dentro de la nube con alambres y torres alrededor era peor.</li>
<li><strong>Meteorología:</strong> noche, provincia de clima seco. Faros apagados a pedido para evitar encandilamiento: menos luz, menos referencias.</li>
<li><strong>Personal de tierra:</strong> un mecánico de la dotación actuó como señalero; la investigación verificó “limitada capacitación del personal de apoyo y una comunicación radial insuficiente sobre las condiciones del terreno”.</li>
</ul>
<p>Ninguno de estos factores se podía cambiar a 2 m de altura, pero casi todos se podían conocer y mitigar antes: riego, elección de otro sitio, briefing al señalero y procedimiento nocturno. Esa es la lectura que propone el boletín.</p>
<h3>Ejemplo de mensaje a tierra antes de la llegada (modelo)</h3>
${H.call("«Bomberos, Sanitario 1. Llegamos en 6 minutos.\nNecesitamos el área de la cancha regada en el centro,\nunos 30 por 30 metros, y una franja hacia el norte.\nInformen: superficie, cables, viento y si llovió hoy.\nLuces: dejar encendidas las bajas, apagar las torres que apuntan al norte.»")}
<p>El mensaje pide acciones concretas (riego, luces), datos que el piloto no ve desde el aire (cables, superficie, lluvia reciente) y da tiempo a tierra para cumplir. Corrige directamente las fallas que señaló la investigación del caso LQ-FKA.</p>`
    }
  ],
  quiz: [
    { q: "Según el boletín, los factores externos que no se pueden modificar durante la operación:", o: ["Deben resolverse en el momento, durante la aproximación", "Solo importan en operaciones diurnas en verano", "Deben considerarse en la planificación y evaluación de riesgo previa", "Los resuelve el señalero con indicaciones desde tierra"], a: 2, why: "Lo que no se puede cambiar en vuelo hay que preverlo en el planeamiento." },
    { q: "Para regar 900 m² con 2 litros por m² se necesitan aproximadamente:", o: ["180 litros", "18 000 litros", "1 800 litros", "450 litros"], a: 2, why: "900 m² × 2 L/m² = 1 800 L." },
    { q: "En el caso LQ-FKA, la decisión de continuar el descenso dentro de la nube se consideró adecuada porque:", o: ["El terreno había sido regado y no se esperaba nube", "Era de día y había buenas referencias visuales", "El señalero lo indicó por radio y el piloto lo siguió", "Había obstáculos en la zona que hacían más riesgoso abortar"], a: 3, why: "Abortar dentro de la nube con obstáculos cerca era más riesgoso que continuar el descenso." }
  ],
  refs: ["JST (2026). Boletín DVE, §2.2, §3, §4 y §5.2.", "FAA. AC 135-14B, <em>Helicopter Air Ambulance Operations</em> (sitios de escena y coordinación con personal de tierra)."],
  links: ["jstLQFKA", "ac13514B", "frances", "skyRisk"],
  videos: ["brownExplained", "brownBR"]
});
