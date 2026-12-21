AMPLIAR("m06", {
  chapters: [
    {
      title: "Ampliación: margen de potencia, instrumentos y escenarios de despegue",
      html: `
<p>El boletín recuerda que en el despegue “la tripulación cuenta con mayor conocimiento de las condiciones del terreno” que en el aterrizaje, pero que la maniobra “debe planificarse en función del tipo de superficie y de la potencia disponible” (JST, 2026, §5.4). Este capítulo muestra cómo transformar esa frase en una decisión concreta antes de aplicar potencia.</p>
<h3>Paso 1: calcular el margen de potencia</h3>
<p>El entrenamiento pide el “uso de tablas de rendimiento que permitan calcular y gestionar con precisión la máxima potencia disponible para un despegue de alta performance” (JST, 2026, §5.4.4). La cuenta básica compara la potencia (o el torque) necesaria para el estacionario fuera de efecto suelo (HOGE) con la disponible.</p>
${H.key("Ejemplo trabajado (valores ilustrativos, usar siempre las tablas del RFM)", `<table>
<tr><th>Condición</th><th>Torque HOGE requerido</th><th>Torque máximo disponible (despegue)</th><th>Margen</th><th>Técnica sugerida</th></tr>
<tr><td>Invierno, 300 m, peso medio</td><td>82 %</td><td>100 %</td><td>18 %</td><td>Máxima performance (vertical)</td></tr>
<tr><td>Verano, 35 °C, 500 m, peso alto</td><td>96 %</td><td>100 %</td><td>4 %</td><td>Despegue con velocidad o rodado (si hay ruedas y superficie)</td></tr>
<tr><td>Verano, 40 °C, 1 200 m, peso máximo</td><td>103 %</td><td>100 %</td><td>negativo</td><td>No hay estacionario fuera de efecto suelo: reducir peso o no despegar desde ese sitio</td></tr>
</table>
<p>La lógica es la del boletín: el despegue rodado “es especialmente útil cuando la potencia disponible no permite un ascenso vertical desde estacionario” (§5.4.3).</p>`)}
<h3>Paso 2: decidir qué instrumento manda en cada segundo</h3>
<p>El boletín destaca que el HSI “puede constituir una referencia importante para mantener el rumbo previsto y detectar oportunamente movimientos de guiñada” y recomienda delegar el ascenso al piloto automático cuando tiene funciones de ascenso vertical (JST, 2026, §5.4.1). Un reparto posible para despegue de máxima performance:</p>
<table>
<tr><th>Tiempo</th><th>Piloto que vuela</th><th>Monitor</th></tr>
<tr><td>0–3 s (aplicación de potencia)</td><td>ADI nivelado, torque hacia el valor calculado</td><td>Canta torque y temperaturas</td></tr>
<tr><td>3–10 s (dentro de la nube)</td><td>ADI y HSI: actitud y rumbo fijos; nada de mirar afuera</td><td>Canta radioaltímetro y variómetro: “30… 50… ascendiendo”</td></tr>
<tr><td>Salida de la nube</td><td>Recupera referencias visuales, inicia traslación</td><td>Canta “visual, libre de obstáculos”</td></tr>
</table>
<h3>Paso 3: el despegue con velocidad, sin sorpresas</h3>
<p>El despegue con velocidad exige “asegurar previamente que no existan obstáculos en la trayectoria de salida” y hacerlo “siempre que sea posible, con viento de frente”; el cíclico adelante se aplica “en el momento exacto en que se separa del suelo” para “salir por delante de la nube” (JST, 2026, §5.4.2). El riesgo propio de la técnica es acelerar demasiado cerca del suelo con la nariz baja: el patín delantero o la rueda pueden tocar, y el piloto, sin referencias, puede sentir que asciende cuando no lo hace (ilusión somatogravítica, módulo 1). El monitor debe cantar el radioaltímetro hasta superar una altura acordada.</p>
<h3>Escenario analizado (didáctico): despegue nocturno desde una cancha con paciente a bordo</h3>
<p>Este escenario es un ejemplo construido para el curso, no un caso real. BO 105, noche, cancha de tierra seca, alambrado de 3 m en tres lados, salida libre hacia el oeste, viento calmo, verano, margen de potencia de 6 %.</p>
<ol>
<li><strong>Técnica:</strong> el margen es bajo para un ascenso vertical prolongado y no hay ruedas: despegue con velocidad hacia el oeste, el único sector libre.</li>
<li><strong>Preparación:</strong> pedir a los bomberos que rieguen la franja de salida mientras se carga al paciente; apagar luces estroboscópicas que se reflejan en el polvo.</li>
<li><strong>Briefing:</strong> “Despegue con velocidad, rumbo 270. Si perdemos referencias antes de 30 ft, actitud de ascenso en el ADI y potencia máxima; no volvemos al suelo. Médico: paciente asegurado y sin conversación hasta 500 ft.”</li>
<li><strong>Aborto:</strong> solo antes de que la aeronave se separe del suelo. Una vez en el aire y dentro de la nube, volver a apoyar sin referencias es la peor opción.</li>
</ol>
${H.danger("Errores frecuentes en el despegue DVE", "<ul><li><strong>Quedarse en estacionario «para ver»:</strong> el boletín pide «evitar o reducir al mínimo el tiempo en vuelo estacionario» (§5.4.1); cada segundo de estacionario agranda la nube.</li><li><strong>No esperar a que se disperse el polvo:</strong> en el despegue rodado con paso previo, el boletín advierte que hay que considerar «el tiempo necesario para que las partículas se dispersen» (§5.4.3).</li><li><strong>Aplicar potencia sin cifra objetivo:</strong> sin el torque calculado, el piloto tiende a quedarse corto (y no sale de la nube) o a exceder límites.</li><li><strong>Girar dentro de la nube:</strong> el rumbo se mantiene fijo en el HSI hasta salir; un viraje sin referencias suma desorientación y riesgo de obstáculos.</li></ul>")}
<h3>Lo que muestran los casos</h3>
<p>En el caso del AS350 en Rusia (2015) visto en este módulo y en el suceso LQ-FKA, la pérdida de referencias se produjo muy cerca del suelo. El despegue tiene una ventaja que el aterrizaje no tiene: el piloto <em>conoce</em> el sitio y puede elegir el momento, la dirección y la preparación. Desaprovechar esa ventaja —despegar apurado, sin calcular el margen ni briefear— convierte la maniobra más controlable en otra pérdida de control.</p>`
    }
  ],
  quiz: [
    { q: "Si el torque requerido para HOGE supera el disponible, la decisión correcta es:", o: ["Hacer un despegue de máxima performance igual", "Despegar de noche, con aire más frío", "Reducir peso o no despegar desde ese sitio", "Hacer un estacionario más bajo"], a: 2, why: "Sin margen de potencia no hay despegue seguro: se reduce peso o se elige otro sitio." },
    { q: "Según el boletín, el despegue rodado es especialmente útil cuando:", o: ["Sobra potencia y se quiere ahorrar tiempo de estacionario", "El terreno es blando y el tren de patines se hunde", "La potencia disponible no permite un ascenso vertical desde estacionario", "No hay espacio suficiente para una carrera de despegue"], a: 2, why: "Con poco margen de potencia, la carrera permite ganar sustentación de traslación antes de ascender." },
    { q: "En el despegue de máxima performance, el boletín destaca el HSI porque:", o: ["Muestra la potencia disponible durante el ascenso vertical", "Indica la altura sobre el terreno cuando se pierde la visual", "Ayuda a mantener el rumbo y detectar guiñadas sin referencias visuales", "Reemplaza al ADI si este falla dentro de la nube de polvo"], a: 2, why: "Sin referencias externas la guiñada pasa inadvertida; el HSI muestra el cambio de rumbo enseguida." }
  ],
  refs: ["JST (2026). Boletín DVE, §5.4, §5.4.1, §5.4.2, §5.4.3 y §5.4.4.", "FAA. <em>Helicopter Flying Handbook</em>, cap. 7 (performance) y despegue de máxima performance."],
  links: ["ehestHE1page", "frances", "ehest9"],
  videos: ["brownDust"]
});
