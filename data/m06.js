COURSE.add({
  id: "m06", n: 6, hours: 7,
  title: "Técnicas de despegue en DVE",
  subtitle: "Máxima performance, despegue con velocidad y despegue rodado, con la lógica HEMS",
  objectives: [
    "Describir las tres técnicas de despegue del boletín JST y sus condiciones de aplicación",
    "Integrar el piloto automático y los instrumentos (HSI, ADI, radar altímetro) en el despegue",
    "Vincular la performance disponible (tablas RFM) con la técnica elegida",
    "Adaptar el despegue a la presencia del paciente y a la operación nocturna"
  ],
  chapters: [
    {
      title: "Despegar en DVE: ventajas y trampas",
      html: `
<p>El boletín destaca que en el despegue “a diferencia del aterrizaje, la tripulación cuenta con <strong>mayor conocimiento de las condiciones del terreno</strong>”. No obstante, el despegue en DVE tiene riesgos propios: la nube se forma <strong>al levantar el colectivo</strong>, la aeronave está pesada (paciente, equipo, combustible), y un abandono tardío puede terminar en una caída desde baja altura. Los datos militares citados (2001–2007) indican que la mayor parte de los incidentes con daño ocurre en aterrizajes (alrededor del 80 %) y el resto en despegues; aun así hay casos civiles de despegue o aborto de despegue con vuelco dinámico (por ejemplo, un AS355 en 2001). La menor frecuencia no significa menor severidad.</p>
<table>
<tr><th>Variable de planificación</th><th>Pregunta clave</th></tr>
<tr><td>Potencia disponible</td><td>¿Hay margen de potencia para el ascenso vertical (HOGE) con el peso real y la altitud-densidad?</td></tr>
<tr><td>Obstáculos de salida</td><td>¿Hay trayectoria libre para el despegue con velocidad? ¿Con qué viento?</td></tr>
<tr><td>Superficie</td><td>¿Polvo fino, nieve, arena, hierba alta? ¿Es dura y limpia (apta para rodado)?</td></tr>
<tr><td>Tren</td><td>Patines (BO 105) o ruedas (AW109E con tren retráctil): determina si el rodado es viable</td></tr>
<tr><td>Tripulación</td><td>¿Quién monitorea instrumentos y quién el exterior? ¿Qué pasa si se pierde la visual?</td></tr>
<tr><td>Paciente</td><td>¿Condición clínica crítica? ¿Hay camilla fijada? ¿Se pueden tolerar maniobras bruscas?</td></tr>
</table>
${H.info("Cat A y perfiles de performance", "<p>Los perfiles de despegue certificados (por ejemplo, Categoría A con procedimientos de pista/helipuerto, o clase de performance 1/2) tienen reglas propias. Las técnicas para DVE deben <strong>integrarse</strong> con esos perfiles, no reemplazarlos, y validarse con el RFM.</p>")}`
    },
    {
      title: "Despegue de máxima performance",
      html: `
<p><strong>JST (5.4.1):</strong> ascenso vertical con <strong>máxima potencia disponible</strong> para salir rápidamente de la nube de partículas, evitando o reduciendo al mínimo el tiempo en estacionario. El piloto debe <strong>supervisar los instrumentos</strong>; el <strong>HSI</strong> es una referencia importante para mantener el rumbo y detectar guiñada durante la pérdida de visual. En helicópteros con <strong>piloto automático con función de ascenso vertical</strong> se recomienda <strong>delegar la maniobra al sistema</strong>. Una vez superada la capa de partículas, se inicia el vuelo traslacional con las referencias restablecidas.</p>
<h3>Secuencia sugerida</h3>
<ol>
<li>Calcular potencia disponible (tablas del RFM) y peso al despegue. Confirmar margen sobre HOGE.</li>
<li>Briefing: <strong>altura de salida de nube</strong>, quién monitorea qué, qué se hace si hay pérdida de visual.</li>
<li>Seleccionar modos del AFCS (si corresponde: retención de actitud/rumbo, retención de altitud/vertical).</li>
<li>Colectivo suave y decidido hasta el valor de potencia calculado; <strong>mirar el HSI/ADI</strong> para sostener rumbo y nivelado.</li>
<li>Vigilar torque/temperatura (límites del RFM); no sobrepasar.</li>
<li>Al salir de la capa, verificar visual y pasar a <strong>traslación</strong>, cuidando el H-V.</li>
</ol>
<h3>Puntos críticos</h3>
<ul>
<li><strong>No “peinar”</strong> el cíclico: cualquier movimiento incrementa el riesgo de deriva en la fase ciega.</li>
<li>Control del <strong>pedal</strong> para sostener el rumbo (guiñada inadvertida).</li>
<li>No retraer el tren si el RFM lo prohíbe en esa fase; alinear con el procedimiento.</li>
<li><strong>Aborto</strong>: si la potencia no responde, bajar colectivo con suavidad y aterrizar vertical solo si hay referencia; de lo contrario mantener instrumentos y potencia suficiente.</li>
</ul>
${H.warn("Dependencia del piloto automático", "<p>Delegar al sistema es una excelente práctica, <strong>solo si está certificado y entrenado para esa fase</strong> y se conoce su modo de falla. Practicar en simulador antes de usarlo en operación real. Muchas aeronaves HEMS no tienen modos de vertical a baja altura; consulte el RFM y el suplemento del AFCS.</p>")}`
    },
    {
      title: "Despegue con velocidad y despegue rodado",
      html: `
<h3>Despegue con velocidad (JST 5.4.2)</h3>
<p>Previo: asegurar que <strong>no existan obstáculos en la trayectoria de salida</strong>; realizar, <strong>siempre que sea posible, con viento de frente</strong>. Al aplicar potencia y quedar la aeronave ligera sobre el tren, se aplica <strong>cíclico hacia adelante</strong> para iniciar traslación <strong>en el momento exacto en que se separa del suelo</strong>. Objetivo: salir <strong>por delante de la nube</strong> y mantener referencias visuales en la línea de vuelo.</p>
<ul>
<li>Funciona con poca potencia disponible; no exige HOGE.</li>
<li>Requiere <strong>espacio libre longitudinal</strong> y cumplir el H-V.</li>
<li>La velocidad inicial debe ser suficiente para dejar atrás la nube y evitar “bolsas” de polvo adelante.</li>
<li>Con deriva lateral, el patín puede engancharse: <strong>sin deriva</strong>, alineado con el eje de salida.</li>
</ul>
<h3>Despegue rodado (JST 5.4.3)</h3>
<p>Recomendado para helicópteros con <strong>tren de ruedas</strong>, especialmente sobre superficies <strong>duras y relativamente limpias</strong>. Se requiere <strong>longitud suficiente</strong> para la carrera; con una capa fina de partículas, puede aplicarse <strong>un leve paso previo al rodaje para dispersarlas</strong> (considerando el tiempo necesario para que se dispersen antes de iniciar la maniobra). Cuando el helicóptero queda ligero sobre el tren, se aplica cíclico adelante para ir ganando velocidad progresivamente hasta la traslación. Útil cuando <strong>la potencia disponible no permite un ascenso vertical desde estacionario</strong>.</p>
<table>
<tr><th>Técnica</th><th>Requiere</th><th>Útil cuando</th><th>Riesgo principal</th></tr>
<tr><td>Máxima performance</td><td>Potencia sobre HOGE; piloto automático ideal</td><td>Espacio confinado, obstáculos al frente</td><td>Deriva/guiñada en fase ciega</td></tr>
<tr><td>Con velocidad</td><td>Trayectoria libre y viento de frente</td><td>Potencia limitada; sitio abierto</td><td>Obstáculos; H-V; patín enganchado</td></tr>
<tr><td>Rodado</td><td>Ruedas; superficie dura y limpia; longitud</td><td>Potencia insuficiente para ascenso vertical</td><td>Longitud insuficiente; superficie blanda; frenos</td></tr>
</table>
${H.info("Flota Modena HEMS", "<p>El AW109E opera con tren de ruedas retráctil (rodado viable donde el RFM lo permite); el BO 105 opera sobre patines (rodado no aplicable). Verifique restricciones y procedimientos de su manual antes de adoptar cualquier técnica.</p>")}`
    },
    {
      title: "Despegue nocturno, con paciente y abortos",
      html: `
<h3>Noche</h3>
<ul>
<li>Instrumentos antes que paisaje: el despegue nocturno desde un sitio oscuro es un “despegue IFR” en los primeros segundos.</li>
<li>Ilusión somatogravitatoria: acelerar al despegar puede inducir sensación de “subir”; <strong>el ADI manda</strong>.</li>
<li>Con NVG: ajustar luces; evitar luz blanca que refleje en el polvo.</li>
<li>Considerar el <strong>sitio de despegue iluminado</strong> y la salida sobre terreno con luces.</li>
</ul>
<h3>Con paciente</h3>
<ul>
<li>Briefing con el médico y el ATO: <strong>nivel de maniobra esperado</strong>; necesidad de sujeción; apoyo de soporte vital.</li>
<li>La condición clínica no autoriza saltear criterios de seguridad: si un despegue requiere una técnica que el piloto no domina, se <strong>cambia el sitio</strong> (traslado terrestre corto hasta un helipuerto mejor) antes que improvisar.</li>
</ul>
<h3>Aborto del despegue</h3>
<ol>
<li>Decidir <strong>antes del despegue</strong> la altura/velocidad por debajo de la cual se aterriza recto y sobre qué referencia.</li>
<li>Con pérdida de visual en el ascenso: <strong>seguir ascendiendo por instrumentos</strong> con potencia, actitud nivelada y rumbo constante; no intentar aterrizar a ciegas salvo que el procedimiento lo indique.</li>
<li>Con pérdida de visual en tierra o a muy baja altura (&lt; 5 ft y sin deriva): bajar colectivo con suavidad y mantener cíclico neutro hasta contacto, evitando cualquier giro.</li>
</ol>
${H.call("Piloto: \"Despegue de máxima performance, ADI y HSI, rumbo 050.\"\nATO:    \"Despejado atrás, derecha, izquierda.\"\nPiloto: \"Tomando potencia.\"\nATO:    \"Cinco, diez, veinte pies — sin deriva.\"\nPiloto: \"Instrumentos, salgo de nube, traslación.\"")}`
    }
  ],
  quiz: [
    { q: "En el despegue de máxima performance, el HSI se utiliza para:", o: ["Verificar la altura sobre el terreno mientras se asciende sin referencias", "Mantener el rumbo y detectar la guiñada cuando se pierden las referencias visuales", "Controlar el torque disponible y evitar el sobretorque en el ascenso", "Medir la velocidad de traslación al iniciar la transición al vuelo"], a: 1, why: "Sin referencias externas la guiñada pasa inadvertida; el HSI muestra el cambio de rumbo enseguida." },
    { q: "El despegue con velocidad requiere, siempre que sea posible:", o: ["Viento de frente y trayectoria libre de obstáculos", "Viento de cola para acelerar más rápido", "Estacionario prolongado para estabilizar antes de acelerar", "Viento cruzado para que la nube se desplace al costado"], a: 0, why: "La aceleración deja la nube atrás; con viento de frente se gana sustentación antes y la senda debe estar libre." },
    { q: "El despegue rodado se recomienda para:", o: ["Helicópteros de patines sobre terreno firme y relativamente limpio", "Cualquier helicóptero sobre nieve compacta o hielo sin obstáculos", "Helicópteros con tren de ruedas sobre superficies duras y relativamente limpias", "Helicópteros con tren de ruedas sobre pasto alto o terreno blando"], a: 2, why: "La técnica rodada necesita tren de ruedas y una superficie firme y limpia; con patines no es aplicable." },
    { q: "El despegue rodado es útil cuando:", o: ["La potencia disponible no permite ascenso vertical desde estacionario", "Sobra potencia y se busca reducir el tiempo de exposición", "Hay obstáculos altos al frente del sitio que exigen ascender", "El viento es de cola y no se puede cambiar el rumbo de despegue"], a: 0, why: "Con poco margen de potencia, la carrera permite ganar sustentación de traslación antes de ascender." },
    { q: "La mejor decisión previa al despegue en DVE incluye:", o: ["Esperar en estacionario el tiempo necesario para que se disipe la nube", "Definir la altura y velocidad de aborto y quién monitorea qué", "Dejar el reparto de tareas para cuando aparezca la nube", "Decidir la técnica de despegue una vez en estacionario"], a: 1, why: "Las decisiones críticas (cuándo abortar, quién mira afuera, quién canta) se toman antes de la nube, no dentro de ella." },
    { q: "Ante pérdida de visual durante un ascenso vertical a potencia:", o: ["Seguir ascendiendo por instrumentos con actitud nivelada y rumbo constante", "Bajar el colectivo y volver al suelo en vertical", "Girar para buscar una referencia en el suelo", "Frenar el ascenso y mantener estacionario hasta que se disipe la nube"], a: 0, why: "Dentro de la nube no hay referencias para volver al suelo con seguridad: se sigue el perfil por instrumentos hasta salir." },
    { q: "En despegue nocturno, la ilusión somatogravitatoria se contrarresta:", o: ["Confiando en la sensación de cabeceo", "Reduciendo la aceleración hasta que pase la sensación", "Confiando en el ADI", "Mirando afuera hasta encontrar el horizonte"], a: 2, why: "La aceleración se percibe como cabeceo hacia arriba; el ADI muestra la actitud real y evita empujar el cíclico." }
  ]
});
