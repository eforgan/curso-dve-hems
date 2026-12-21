AMPLIAR("m04", {
  chapters: [
    {
      title: "Ampliación: herramientas de decisión de la FAA aplicadas al DVE",
      html: `
<p>La lista de EHEST y el FRAT dicen <em>qué</em> mirar. Este capítulo agrega herramientas para <em>decidir</em> con esa información, tomadas del <em>Risk Management Handbook</em> de la FAA (FAA-H-8083-2A), y las aplica a una misión HEMS con riesgo de DVE.</p>
<h3>PAVE: ordenar los riesgos antes del despegue</h3>
<table>
<tr><th>Letra</th><th>Significado</th><th>Preguntas DVE</th></tr>
<tr><td><strong>P</strong></td><td>Piloto (y tripulación)</td><td>¿Horas recientes por instrumentos? ¿Fatiga al final del turno? ¿Práctica reciente de aterrizaje directo sin estacionario?</td></tr>
<tr><td><strong>A</strong></td><td>Aeronave</td><td>¿Margen de potencia para estacionario fuera de efecto suelo? ¿Piloto automático operativo? ¿Radioaltímetro y HTAWS en servicio?</td></tr>
<tr><td><strong>V</strong></td><td>Entorno (enVironment)</td><td>¿Suelo seco y suelto? ¿Noche? ¿Viento calmo? ¿Sitio desconocido?</td></tr>
<tr><td><strong>E</strong></td><td>Presiones externas</td><td>¿Paciente crítico? ¿Autoridad a bordo? ¿Llamada de un hospital insistiendo?</td></tr>
</table>
<h3>3P: el ciclo que se repite en vuelo</h3>
<p>El manual propone repetir en cada fase el ciclo <strong>Percibir</strong> (qué cambió), <strong>Procesar</strong> (qué significa para la seguridad) y <strong>Proceder</strong> (qué hago). En una aproximación DVE, el ciclo debe correr al menos tres veces: en el reconocimiento alto, al cruzar 200 ft y a la altura de decisión.</p>
${H.key("Ejemplo trabajado: aplicar 3P en la aproximación", `<table>
<tr><th>Punto</th><th>Percibir</th><th>Procesar</th><th>Proceder</th></tr>
<tr><td>Reconocimiento alto</td><td>Cancha de tierra, sin riego, alambrado en tres lados</td><td>Polvo probable; poca opción de aborto lateral</td><td>Pedir riego o cambiar de sitio; si se sigue, aproximación con velocidad por el lado libre</td></tr>
<tr><td>200 ft</td><td>Viento variable, polvo levantado por un vehículo</td><td>El suelo está más suelto de lo esperado</td><td>Confirmar roles: monitor afuera, piloto en instrumentos a partir de 50 ft</td></tr>
<tr><td>Altura de decisión (p. ej. 20 ft)</td><td>Nube delante del parabrisas</td><td>Referencias perdidas antes del toque</td><td>Ejecutar la acción pactada: continuar nivelado si hay referencia del monitor, o abortar con potencia y actitud por instrumentos</td></tr>
</table>`)}
<h3>IMSAFE: la parte de la decisión que es el propio piloto</h3>
<p>Enfermedad (<em>Illness</em>), medicación, estrés, alcohol, fatiga y alimentación (<em>Eating</em>). En HEMS la fatiga es la que más pesa: las misiones nocturnas al final de un turno largo coinciden con la peor percepción visual y con la menor tolerancia a la carga de trabajo. Un FRAT que no pregunta por la fatiga está incompleto.</p>
<h3>Requisitos regulatorios: lo que exige la norma estadounidense para HAA</h3>
<p>En Estados Unidos, la Subparte L de la Parte 135 obliga a los operadores de ambulancia aérea en helicóptero a realizar un <strong>análisis de riesgo previo al vuelo</strong> (14 CFR 135.617), a planificar los vuelos VFR con criterios específicos (135.615), a respetar mínimos VFR propios (135.609) y a dar un briefing de seguridad al personal médico (135.621). La circular AC 135-14B desarrolla cómo cumplirlos. Aunque Modena HEMS opera bajo normativa argentina, estos textos son una buena referencia de “cómo se ve” un sistema maduro de decisión, y el módulo 13 explica cómo se relacionan con BARS y con la RAAC.</p>
<h3>Caso analizado: la presión autoimpuesta en el S-76B de Calabasas</h3>
<p>En el informe NTSB/AAR-21/01, la junta estadounidense señaló entre los factores del accidente del S-76B (26 de enero de 2020, nueve víctimas) la decisión del piloto de continuar el vuelo VFR en condiciones meteorológicas instrumentales, su probable <strong>presión autoimpuesta</strong> para completar el vuelo y el <strong>sesgo de continuidad del plan</strong>. Nadie le ordenó seguir: la presión venía de la relación con el cliente y del deseo de cumplir. Es la letra E de PAVE, invisible si no se pregunta.</p>
<p>Traducido a HEMS: el paciente crítico es una presión externa legítima, pero no cambia la física del polvo ni de la nube. Una política escrita que diga “el piloto no conoce el estado del paciente al decidir si acepta la misión” —usada por muchos operadores aeromédicos— separa la decisión aeronáutica de la emoción de la misión.</p>
${H.warn("El costo de no decidir", "<p>La decisión de no despegar o de cambiar de sitio casi nunca queda registrada como un acierto, porque el accidente que evitó no ocurrió. El SMS debe registrar y valorar esas decisiones (módulo 12) para que no se perciban como fracasos.</p>")}`
    }
  ],
  quiz: [
    { q: "En la herramienta PAVE de la FAA, la letra E se refiere a:", o: ["Equipamiento de la aeronave", "Presiones externas", "Emergencias previstas", "Experiencia del piloto"], a: 1, why: "PAVE: Piloto, Aeronave, Entorno (enVironment) y presiones Externas." },
    { q: "El ciclo 3P del Risk Management Handbook es:", o: ["Planificar, Probar, Pilotar", "Percibir, Procesar, Proceder", "Potencia, Paso, Pedales", "Preguntar, Pensar, Parar"], a: 1, why: "Percibir el peligro, procesar el riesgo y proceder con la mejor opción." },
    { q: "La norma estadounidense que exige un análisis de riesgo previo al vuelo en ambulancia aérea en helicóptero es:", o: ["14 CFR 91.103", "SPA.HEMS.120", "14 CFR 135.609", "14 CFR 135.617"], a: 3, why: "14 CFR 135.617 exige el análisis de riesgo previo al vuelo en ambulancia aérea en helicóptero." },
    { q: "En el accidente del S-76B de Calabasas, el NTSB señaló como factor:", o: ["Una falla de motor en ascenso dentro de las nubes", "La presión autoimpuesta y el sesgo de continuidad del plan", "Una orden del cliente de continuar el vuelo", "Un error del controlador de tránsito aéreo"], a: 1, why: "El piloto continuó con mal tiempo por presión autoimpuesta y sesgo de continuidad del plan." }
  ],
  refs: ["FAA (2022). <em>Risk Management Handbook</em> (FAA-H-8083-2A): PAVE, 3P, IMSAFE.", "14 CFR Part 135, Subparte L (135.609, 135.615, 135.617, 135.621) y FAA AC 135-14B.", "NTSB (2021). NTSB/AAR-21/01, S-76B N72EX, Calabasas, California."],
  links: ["faaRMH", "ecfr135L", "ac13514B", "ntsbAAR2101"],
  videos: ["goNoGoAero", "goNoGoRT", "fratTool"]
});
