AMPLIAR("m05", {
  chapters: [
    {
      title: "Ampliación: geometría de las tres técnicas y puntos de decisión",
      html: `
<p>El boletín resume las técnicas de aterrizaje en una frase: deben “minimizar la pérdida de referencias visuales y evitar transiciones prolongadas al vuelo estacionario”, y “siempre debe tenerse en cuenta el diagrama de velocidad-altura propio de cada helicóptero” (JST, 2026, §5.3). Este capítulo pone números a cada técnica para que el piloto pueda planificarla y briefearla.</p>
<h3>Aproximación alta y aterrizaje al toque: la cuenta completa</h3>
<p>El boletín da los parámetros: inicio “a partir de 200–250 ft”, régimen de descenso “300–400 ft/min” y velocidad “cercana a la de traslación efectiva” (JST, 2026, §5.3.2).</p>
${H.key("Ejemplo trabajado: 250 ft, 400 ft/min, 30 kt de velocidad sobre el suelo", `<ul>
<li>Tiempo de descenso: 250 ft ÷ 400 ft/min = 0,625 min ≈ <strong>38 s</strong>.</li>
<li>Velocidad sobre el suelo: 30 kt ≈ 3 040 ft/min ≈ 15 m/s.</li>
<li>Distancia recorrida: 15 m/s × 38 s ≈ <strong>570 m</strong> (unos 0,3 NM).</li>
<li>Ángulo de la senda: arctan(400 ÷ 3 040) ≈ <strong>7,5°</strong>.</li>
</ul>
<p>Lectura práctica: la aproximación empieza a algo más de medio kilómetro del punto de toque. Si el sitio está rodeado de obstáculos que obligan a una senda de 12° o 15°, la técnica pierde su ventaja: el polvo alcanza al helicóptero antes del toque. Con viento de frente de 10 kt la velocidad sobre el suelo baja y la senda se hace más empinada; hay que recalcular.</p>`)}
<h3>Aterrizaje con corrida: cuándo sí con patines y cuándo con ruedas</h3>
<p>El boletín la recomienda “en superficies extensas, sin pendiente y de buena consistencia (terreno duro)” (JST, 2026, §5.3.1). La diferencia entre la flota es importante:</p>
<table>
<tr><th></th><th>Tren de patines (BO 105)</th><th>Tren de ruedas (AW109E)</th></tr>
<tr><td>Superficie</td><td>Dura y lisa; los patines pueden engancharse en surcos, piedras o pozos</td><td>Dura; las ruedas toleran mejor pequeñas irregularidades</td></tr>
<tr><td>Velocidad de toque</td><td>La mínima que mantenga la nube detrás; según RFM</td><td>Según RFM; frenos disponibles para detenerse</td></tr>
<tr><td>Riesgo principal</td><td>Enganche de patín, vuelco dinámico, carga en el mástil</td><td>Rueda delantera en terreno blando; frenado brusco con cíclico atrás</td></tr>
<tr><td>Distancia</td><td>Prever una franja libre de varias decenas de metros</td><td>Igual, más el recorrido de frenado</td></tr>
</table>
${H.warn("Comprobar en el RFM", "<p>Los valores de velocidad máxima de toque con corrida y las restricciones de tren dependen del modelo y la configuración. Este curso no reemplaza el manual de vuelo ni el Manual de Operaciones.</p>")}
<h3>Estacionario alto y descenso vertical: el tiempo dentro de la zona de riesgo</h3>
<p>El boletín pide un estacionario “a más de 100 ft” y descenso “menor a 300 ft/min” (JST, 2026, §5.3.3). Desde 100 ft a 250 ft/min, el descenso dura <strong>24 s</strong>, todo ese tiempo sin velocidad de traslación, con potencia alta y cerca del umbral del anillo de vórtice (módulo 2). Por eso el boletín lo reserva a aeronaves “con suficiente potencia o sistemas automáticos de asistencia al aterrizaje” y a superficies “duras y confinadas”.</p>
<h3>Puntos de decisión: qué se dice y qué se hace</h3>
<table>
<tr><th>Punto</th><th>Técnica</th><th>Condición para continuar</th><th>Acción si no se cumple</th></tr>
<tr><td>Inicio de la aproximación (200–250 ft)</td><td>Todas</td><td>Senda libre, viento conocido, roles briefeados</td><td>Circuito y nuevo reconocimiento</td></tr>
<tr><td>Altura de nube esperada (≈ un diámetro de rotor)</td><td>Alta/toque y corrida</td><td>Velocidad mantenida; la nube queda detrás</td><td>Si la nube adelanta al helicóptero por encima de la altura de decisión: aborto</td></tr>
<tr><td>Altura de decisión (p. ej. 20 ft o la que fije el MO)</td><td>Todas</td><td>Referencia visual del punto de toque o del monitor</td><td>Por encima: aborto con potencia y actitud por instrumentos. Por debajo: continuar nivelado, sin deriva, con descenso suave</td></tr>
</table>
<h3>Caso analizado: el LQ-FKA leído como técnica de aproximación</h3>
<p>El LQ-FKA perdió las referencias “a una altura de entre uno y dos metros”, es decir, por debajo de cualquier altura de decisión razonable, y la tripulación decidió “continuar con el descenso y realizar el aterrizaje lo antes posible” (JST, 2026, §4). La técnica cumplió su objetivo de llevar la aeronave muy cerca del suelo antes de perder la visual; lo que faltó fue lo que no depende de la técnica: preparación del terreno, procedimiento nocturno y comunicación con tierra. El resultado —rebote, daño en la ballesta del esquí y excedencia del momento de mástil— muestra que, aun con la decisión correcta, un toque en polvo sin referencias es un evento de daño potencial. La mejor técnica es la que se combina con un sitio preparado.</p>
${H.danger("Errores frecuentes en las tres técnicas", "<ul><li><strong>Desacelerar tarde y fuerte:</strong> la actitud de cola baja y la desaceleración brusca que el boletín pide evitar (§5.3.2) hacen que la nube alcance al helicóptero y que el rotor de cola quede cerca del suelo.</li><li><strong>Buscar el estacionario por costumbre:</strong> el boletín recuerda que frente a un DVE «no es aconsejable realizar una aproximación normal con un vuelo estacionario y posterior descenso» (§2.2).</li><li><strong>Mirar afuera los dos pilotos:</strong> dentro de la nube nadie vuela los instrumentos; el reparto de tareas se define antes.</li><li><strong>Decidir la técnica en la final:</strong> la técnica, la altura de decisión y la acción de aborto se eligen en el reconocimiento y se dicen en el briefing.</li></ul>")}
<h3>Ejercicio de planificación</h3>
<p>Sitio: ruta provincial cortada por la policía, asfalto con banquina de tierra, cables a 40 m al sur, viento norte 8 kt, noche, AW109E. Elija técnica, dirección de aproximación, altura de decisión y acción de aborto. Justifique cada elección con un párrafo del boletín.</p>`
    }
  ],
  quiz: [
    { q: "Una aproximación desde 250 ft a 400 ft/min dura aproximadamente:", o: ["6 segundos", "2 minutos", "15 segundos", "38 segundos"], a: 3, why: "250 ÷ 400 = 0,625 min ≈ 38 s." },
    { q: "El boletín recomienda el aterrizaje con corrida en:", o: ["Terreno blando con pendiente que ayude a frenar", "Superficies extensas, sin pendiente y de terreno duro", "Áreas confinadas con obstáculos cerca", "Pasto alto que amortigüe el contacto"], a: 1, why: "La corrida necesita espacio y terreno firme y sin pendiente." },
    { q: "Si se pierde la visual por encima de la altura de decisión, la acción pactada es:", o: ["Continuar a ciegas", "Entrar en estacionario dentro de la nube", "Esperar a que se disipe", "Abortar con potencia y actitud por instrumentos"], a: 3, why: "Por encima de la altura de decisión, perder la visual implica abortar por instrumentos, como se pactó en el briefing." }
  ],
  refs: ["JST (2026). Boletín DVE, §4, §5.3, §5.3.1, §5.3.2 y §5.3.3.", "FAA. <em>Helicopter Flying Handbook</em>, diagrama altura-velocidad y aterrizaje con corrida."],
  links: ["ehestHE1page", "frances", "ehest2"],
  videos: ["whiteH125"]
});
