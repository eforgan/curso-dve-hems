AMPLIAR("m02", {
  chapters: [
    {
      title: "Ampliación: carga del disco, rotor rígido y viento relativo",
      html: `
<p>El boletín explica que el brownout aparece “especialmente cuando la aeronave opera en efecto suelo” y que la configuración de la aeronave (rotor de cola, altura del tren, tipo de rotor) “influye en el patrón de recirculación” (JST, 2026, §1 y §3). Este capítulo traduce esas frases a números y a decisiones concretas para la flota de Modena HEMS.</p>
<h3>Carga del disco: por qué unos helicópteros levantan más polvo que otros</h3>
<p>La velocidad del aire que el rotor empuja hacia abajo en estacionario depende de la <strong>carga del disco</strong> (peso dividido por el área barrida) y de la densidad del aire. Una aproximación simple de la teoría de cantidad de movimiento es:</p>
${H.call("v ≈ √( carga del disco × g / (2 × ρ) )")}
${H.key("Ejemplo trabajado: BO 105 frente a AW109E (valores aproximados, verificar en el RFM)", `<table>
<tr><th></th><th>BO 105</th><th>AW109E</th></tr>
<tr><td>Diámetro del rotor</td><td>≈ 9,8 m</td><td>≈ 11,0 m</td></tr>
<tr><td>Área del disco</td><td>≈ 76 m²</td><td>≈ 95 m²</td></tr>
<tr><td>Peso de referencia</td><td>2 500 kg</td><td>2 850 kg</td></tr>
<tr><td>Carga del disco</td><td>≈ 33 kg/m²</td><td>≈ 30 kg/m²</td></tr>
<tr><td>Velocidad inducida a nivel del mar (ρ = 1,225)</td><td>≈ 11,5 m/s</td><td>≈ 11,0 m/s</td></tr>
<tr><td>Con densidad 1,05 kg/m³ (día caluroso o altura)</td><td>≈ 12,4 m/s</td><td>≈ 11,9 m/s</td></tr>
</table>
<p>Conclusiones: los dos helicópteros producen un flujo de unos 40 km/h, suficiente para levantar polvo fino y arena seca. En un día caluroso el flujo aumenta cerca de un 8 %, y además la potencia disponible baja: <em>más polvo y menos margen al mismo tiempo</em>. La diferencia entre los dos modelos es pequeña; lo que más pesa es el suelo, la humedad y la técnica.</p>`)}
<h3>Altura de la nube: la regla de un diámetro</h3>
<p>El efecto suelo se nota con claridad por debajo de aproximadamente <strong>un diámetro de rotor</strong> de altura (FAA, <em>Helicopter Flying Handbook</em>, cap. 2). Es la misma franja en la que el flujo choca contra el suelo, se abre hacia afuera y puede volver a subir por delante del disco (recirculación). Para el BO 105 eso significa, en números redondos, menos de 10 m (≈ 30 ft); para el AW109E, menos de 11 m. Por eso la técnica de aproximación del boletín busca llegar a esa franja <strong>con velocidad y ángulo menor</strong>, “de modo que el polvo generado por el disco de rotor quede detrás de la aeronave” (JST, 2026, §2.2).</p>
<h3>Rotor rígido y momento de mástil: lo que importa en el BO 105</h3>
<p>El BK117 del caso LQ-FKA y el BO 105 comparten el concepto de rotor sin articulaciones (<em>hingeless</em>). El boletín explica que, en tierra, “el fuselaje no puede seguir el movimiento del disco rotor” y el momento de flexión en el mástil “puede aumentar considerablemente” (JST, 2026, nota 2). En la práctica:</p>
<ul>
<li>Un contacto con deriva lateral o en pendiente, seguido de una corrección grande de cíclico, carga el mástil aunque el helicóptero no vuelque.</li>
<li>Si la aeronave tiene indicador de momento de mástil, una excedencia obliga a una inspección según el fabricante (en LQ-FKA, 109,3 % y procedimiento de aterrizaje brusco).</li>
<li>En DVE, el objetivo no es solo “no volcar”, sino <strong>tocar nivelado, sin deriva y sin correcciones bruscas de cíclico en tierra</strong>.</li>
</ul>
<h3>Viento relativo y LTE: las zonas de la FAA AC 90-95</h3>
<p>La circular de la FAA sobre guiñada no anticipada (AC 90-95, <em>Unanticipated Right Yaw in Helicopters</em>) identifica sectores de viento relativo en los que el rotor de cola pierde efectividad en un helicóptero con rotor principal antihorario visto desde arriba: interferencia del vórtice del disco principal (viento de alrededor de 285°–315° relativos), efecto veleta con viento de cola (120°–240°) y anillo de vórtice del rotor de cola (210°–330°). En una aproximación DVE con viento calmo o variable, el piloto puede entrar en estos sectores sin saberlo mientras desacelera dentro de la nube.</p>
${H.warn("Verifique el sentido de giro de su aeronave", "<p>Los sectores se invierten en helicópteros con rotor principal horario. Antes de usar estos números, confirme el sentido de giro y las recomendaciones del RFM.</p>")}
<h3>Caso analizado: el estacionario alto y el anillo de vórtice</h3>
<p>El boletín recomienda la técnica de estacionario alto “a más de 100 ft” con descenso vertical “menor a 300 ft/min” y advierte que “requiere especial atención para evitar la entrada en anillos de vórtice” (JST, 2026, §5.3.3). La FAA describe las condiciones típicas del anillo de vórtice: descenso vertical o casi vertical de <strong>al menos 300 ft/min</strong>, velocidad horizontal menor que la de traslación efectiva y el rotor usando entre el 20 % y el 100 % de la potencia (FAA, <em>Helicopter Flying Handbook</em>, cap. 11). Las dos fuentes coinciden: el límite de 300 ft/min del boletín es justamente el borde de la zona de riesgo. Un piloto que pierde la visual a 60 ft y deja aumentar el régimen a 500 ft/min para “salir rápido de la nube” entra en el escenario clásico del anillo de vórtice, cerca del suelo y sin referencias. La salida (cíclico adelante para ganar velocidad o técnica Vuichard, según el RFM) necesita altura que a esa altura ya no hay.</p>`
    }
  ],
  quiz: [
    { q: "La velocidad del flujo descendente en estacionario aumenta cuando:", o: ["Disminuye el peso o aumenta la densidad del aire", "Aumenta la densidad del aire (día frío, nivel del mar)", "Se reduce la carga del disco a igual densidad", "Aumenta la carga del disco o disminuye la densidad del aire"], a: 3, why: "v ≈ √(carga del disco × g / 2ρ)." },
    { q: "El efecto suelo, y con él la recirculación de partículas, se hace notable por debajo de aproximadamente:", o: ["Un diámetro de rotor de altura", "500 ft", "Tres diámetros de rotor", "La altura del tren de aterrizaje"], a: 0, why: "Por debajo de un diámetro de rotor el suelo modifica el flujo y las partículas se recirculan." },
    { q: "En el estacionario alto del boletín, el límite de descenso de 300 ft/min coincide con:", o: ["La velocidad de traslación efectiva del rotor", "El régimen de descenso típico en autorrotación", "El umbral de riesgo de anillo de vórtice que describe la FAA", "El límite de momento de mástil en estacionario"], a: 2, why: "Por encima de unos 300 ft/min de descenso vertical con potencia aparece el riesgo de anillo de vórtice." }
  ],
  refs: ["FAA. <em>Helicopter Flying Handbook</em> (FAA-H-8083-21B), cap. 2 (efecto suelo) y cap. 11 (anillo de vórtice).", "FAA. Advisory Circular AC 90-95, <em>Unanticipated Right Yaw in Helicopters</em>.", "JST (2026). Boletín DVE, §1, §2.2, §3, §5.3.3 y nota 2 (momento de mástil)."],
  links: ["ehestHE1page"],
  videos: []
});
