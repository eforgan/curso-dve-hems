AMPLIAR("m07", {
  chapters: [
    {
      title: "Ampliación: de dónde viene el CRM y cómo se habla en la cabina HEMS",
      html: `
<p>El boletín afirma que “una coordinación eficiente entre los miembros de la tripulación, basada en procedimientos preestablecidos y entrenamientos específicos, mejora significativamente la capacidad para enfrentar entornos DVE” (JST, 2026, §5.1) y pide que la estructura de trabajo en cabina esté “claramente definida” (§5.4.4). Este capítulo explica de dónde viene esa idea y da herramientas concretas de comunicación.</p>
<h3>Un origen que conviene conocer</h3>
<p>El CRM nació a fines de los años setenta, cuando la NASA reunió en 1979 a la industria en el taller <em>Resource Management on the Flightdeck</em> tras una serie de accidentes en los que la aeronave funcionaba bien y la tripulación no. El caso que suele citarse es el del vuelo United 173 (Portland, 1978): la tripulación se concentró en un problema del tren de aterrizaje mientras el combustible se agotaba, y los otros tripulantes no lograron transmitir la urgencia al comandante. No es un caso de helicópteros ni de DVE, pero muestra el mecanismo que se repite en la cabina HEMS: <strong>alguien ve el problema y no logra que quien decide lo escuche a tiempo</strong>.</p>
<h3>Escalera de asertividad: decir lo que se ve, en cuatro escalones</h3>
<p>Muchos programas de CRM enseñan una escala de cuatro pasos para el monitor que detecta un desvío (conocida en inglés como PACE):</p>
<table>
<tr><th>Escalón</th><th>Qué es</th><th>Ejemplo en una aproximación DVE</th></tr>
<tr><td><strong>Indagar</strong></td><td>Pregunta que invita a revisar</td><td>“¿Ves la deriva a la izquierda?”</td></tr>
<tr><td><strong>Alertar</strong></td><td>Dato concreto y preocupación</td><td>“Derivamos izquierda, 2 metros, hacia el alambrado.”</td></tr>
<tr><td><strong>Desafiar</strong></td><td>Propuesta de acción explícita</td><td>“Propongo abortar y volver a la final.”</td></tr>
<tr><td><strong>Emergencia</strong></td><td>Palabra pactada que obliga a actuar</td><td>“¡ABORTO, ABORTO!”</td></tr>
</table>
<p>En la fase crítica del DVE no hay tiempo para los cuatro escalones: el briefing debe dejar claro que, por debajo de la altura de decisión, el monitor salta directo a la palabra pactada y el piloto la ejecuta sin discutir.</p>
<h3>Ejemplo trabajado: briefing de 60 segundos para un equipo mixto</h3>
${H.call("PILOTO: «Aterrizaje en cancha de tierra, polvo probable.\nTécnica: aproximación alta y toque, rumbo 050.\nAltura de decisión 20 pies.\nPor encima de 20 sin visual: aborto, ascenso al rumbo 050.\nPor debajo: continuamos nivelados.\nTécnico: a partir de 50 pies, puerta derecha, cantás altura y deriva.\nMédico: cabina estéril desde ahora hasta los patines en el suelo;\nsi ves cables o personas cerca, decí ABORTO.\n¿Dudas?»")}
<p>El briefing cumple con lo que pide el boletín para el tripulante de cabina trasera: “proporcionar información clara y precisa sobre la altura de la aeronave y su posición relativa respecto al punto de aterrizaje” (JST, 2026, §5.1). También incluye al equipo médico, que en HEMS suele ser el tripulante con menos entrenamiento aeronáutico. En Estados Unidos, la norma de ambulancia aérea exige un briefing de seguridad específico para el personal médico (14 CFR 135.621).</p>
<h3>Cabina estéril</h3>
<p>La regla de cabina estéril —no realizar actividades ni conversaciones ajenas a la operación en fases críticas— está escrita en la norma estadounidense para la Parte 135 (14 CFR 135.100). En HEMS su versión práctica es: desde el inicio de la aproximación hasta el apoyo, y desde el despegue hasta una altura segura, solo se habla de la operación. Una pregunta clínica del médico a 30 ft puede costar la atención que hacía falta para detectar una deriva.</p>
<h3>Caso analizado: la comunicación con tierra en LQ-FKA</h3>
<p>La investigación del LQ-FKA verificó “una limitada capacitación del personal de apoyo y una comunicación radial insuficiente sobre las condiciones del terreno” (JST, 2026, §4). El señalero era un mecánico de la dotación y la tripulación pidió apagar algunos reflectores para evitar el encandilamiento. Desde el CRM, el equipo incluía a ese señalero: si hubiera sabido que el terreno de tierra iba a generar una nube y qué información necesitaba la tripulación, podría haberla dado por radio antes de la final. El CRM moderno —y el TEM del módulo— extiende el equipo a todos los que pueden aportar o recibir información crítica: tripulación, equipo médico, personal de tierra y centro de coordinación.</p>
${H.key("Para llevar al Manual de Operaciones", "<p>1) Palabra de aborto única para toda la tripulación. 2) Briefing que asigne quién mira afuera y quién vuela por instrumentos. 3) Cabina estéril en fases críticas. 4) Mensaje estándar al personal de tierra con lo que la tripulación necesita saber del sitio.</p>")}`
    }
  ],
  quiz: [
    { q: "El CRM se originó a partir de:", o: ["Una serie de fallas de motor en aviones de transporte", "Accidentes en los que la aeronave funcionaba y la tripulación no se coordinó", "Un reglamento específico para la operación de helicópteros", "La introducción del piloto automático en las cabinas"], a: 1, why: "El CRM nació de accidentes en los que la aeronave funcionaba y la tripulación no se coordinó." },
    { q: "En una escala de asertividad, el último escalón es:", o: ["Una palabra pactada que obliga a actuar", "Una pregunta", "Un comentario en el debriefing", "Una sugerencia"], a: 0, why: "La escala va de la pregunta a la palabra pactada (por ejemplo, ABORTO), que obliga a actuar." },
    { q: "La regla de cabina estéril establece que en fases críticas:", o: ["Se puede conversar de la clínica", "Solo se habla de la operación", "El piloto no habla", "Se apaga la radio"], a: 1, why: "Solo se habla de la operación; la conversación clínica espera, salvo una emergencia." }
  ],
  refs: ["NASA (1980). <em>Resource Management on the Flightdeck</em>, actas del taller de 1979 (NASA CP-2120).", "14 CFR 135.100 (cabina estéril) y 135.621 (briefing al personal médico).", "JST (2026). Boletín DVE, §4, §5.1 y §5.4.4."],
  links: ["caaCRM", "airmedCRM", "ecfr135L", "ac13514B"],
  videos: ["crmHelideck", "crmLessons", "crmPersonalities"]
});
