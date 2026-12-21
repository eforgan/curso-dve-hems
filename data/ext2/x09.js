AMPLIAR("m09", {
  chapters: [
    {
      title: "Ampliación: el estudio de los 178 segundos y la recuperación paso a paso",
      html: `
<p>El dato de los 56 segundos que se cita en este módulo tiene un antecedente clásico que vale la pena conocer, porque explica por qué la evitación pesa más que la recuperación.</p>
<h3>El estudio de 1954: 178 segundos</h3>
<p>En 1954, investigadores de la Universidad de Illinois hicieron volar a 20 pilotos sin habilitación instrumental hacia condiciones instrumentales simuladas. Diecinueve perdieron el control de la aeronave; el tiempo promedio hasta la pérdida de control fue de <strong>178 segundos</strong>, con un rango aproximado de 20 a 480 segundos. El estudio, conocido como “178 seconds to live”, sigue siendo citado por la FAA en su material de seguridad. El dato de 56 segundos que difunden HAI y el USHST para helicópteros (este módulo) es más corto, coherente con aeronaves menos estables y más cerca del suelo.</p>
${H.info("Lo que no dicen los números", "<p>Ningún piloto debería pensar que “tiene 56 segundos”. Los números muestran que el tiempo es corto, variable y que se agota antes de lo que uno cree. El piloto entrenado por instrumentos y con un procedimiento claro tiene más tiempo; el que duda y busca referencias afuera, menos.</p>")}
<h3>Recuperación: qué hacer en los primeros 10 segundos</h3>
<p>Las guías de EASA, Airbus, Bell y el USHST coinciden en lo esencial, aunque cada operador debe adaptarlas al RFM:</p>
<table>
<tr><th>Segundos</th><th>Acción</th><th>Por qué</th></tr>
<tr><td>0–2</td><td>Reconocer en voz alta: “IMC, instrumentos”</td><td>Romper la negación; avisar a la tripulación</td></tr>
<tr><td>2–5</td><td>Nivelar alas en el ADI y fijar actitud de ascenso; potencia de ascenso</td><td>Evitar la espiral y alejarse del suelo</td></tr>
<tr><td>5–10</td><td>Mantener rumbo (o el seguro conocido); acoplar el piloto automático si el RFM lo prevé</td><td>Reducir la carga de trabajo; un giro en nube puede degenerar en espiral (EHEST HE 2)</td></tr>
<tr><td>Después</td><td>Altitud segura, comunicar con ATC, configurar navegación y decidir aproximación por instrumentos o regreso</td><td>Pasar de sobrevivir a navegar</td></tr>
</table>
${H.key("Ejemplo trabajado: ¿cuánto tarda en llegar a altitud segura?", `<p>IIMC a 500 ft sobre el terreno, altitud mínima de seguridad del sector 2 500 ft sobre el terreno, ascenso a 1 000 ft/min:</p>
<p style="text-align:center"><strong>(2 500 − 500) ÷ 1 000 = 2 minutos</strong></p>
<p>Dos minutos con la actitud fija en el ADI, sin girar la cabeza (Coriolis, módulo 1) y sin intentar “ver” el suelo. Si el piloto automático está acoplado, son dos minutos de supervisión en lugar de dos minutos de pilotaje manual en condiciones de desorientación.</p>`)}
<h3>Caso analizado: la respuesta del USHST tras Calabasas</h3>
<p>Después de varios accidentes por VFR a IMC, entre ellos el del S-76B en Calabasas (2020), el USHST propuso en 2021 un plan contra la entrada inadvertida en IMC y la desorientación espacial. La Flight Safety Foundation lo resumió así: el equipo propone “más entrenamiento que simule volar con falta de visibilidad” y considera que “se necesitan nuevos esfuerzos para prevenir los accidentes que siguen a una entrada inadvertida en IMC” (FSF, <em>AeroSafety World</em>, 2021). El NTSB, en su informe del caso, señaló que el piloto informó estar ascendiendo cuando en realidad descendía, un cuadro típico de ilusión somatogravítica (NTSB/AAR-21/01).</p>
<p>Las lecciones para Modena HEMS: entrenar la recuperación de manera recurrente, en simulador cuando sea posible (módulo 12); definir mínimos personales y de operador que activen la decisión antes de la nube; y tener escrito qué modo del piloto automático usar y cómo.</p>
<h3>Ejercicio</h3>
<p>Escriba el procedimiento de IIMC de su aeronave en no más de seis líneas, con los callouts del piloto y del monitor, y compárelo con la tabla anterior y con el folleto HE 2 de EHEST.</p>`
    }
  ],
  quiz: [
    { q: "En el estudio de la Universidad de Illinois (1954), el tiempo promedio hasta la pérdida de control en IMC simulado fue de:", o: ["56 segundos", "10 minutos", "20 segundos", "178 segundos"], a: 3, why: "El estudio clásico de 1954 dio 178 s en IMC simulado; los 56 s son la cifra de HAI/USHST para HAA." },
    { q: "La primera acción de control tras reconocer un IIMC es:", o: ["Girar 180° de inmediato para volver a zona visual", "Buscar el suelo por la ventanilla para orientarse", "Nivelar alas en el ADI y fijar actitud de ascenso", "Descender con cuidado para recuperar la visual"], a: 2, why: "Primero se estabiliza: alas niveladas y actitud de ascenso en el ADI; después se navega." },
    { q: "Desde 500 ft hasta 2 500 ft sobre el terreno a 1 000 ft/min se tardan:", o: ["2 minutos", "20 segundos", "5 minutos", "30 segundos"], a: 0, why: "2 000 ft ÷ 1 000 ft/min = 2 minutos." }
  ],
  refs: ["Bryan, L. A., Stonecipher, J. W. y Aron, K. (1954). <em>180-Degree Turn Experiment</em>. University of Illinois Bulletin (estudio de los 178 segundos).", "Flight Safety Foundation (2021). «Helicopter Group Offers Plan to Fight Spatial Disorientation», <em>AeroSafety World</em>.", "EASA/EHEST. Folleto HE 2 «Helicopter Airmanship»."],
  links: ["fsfSD", "vertIIMC", "ehest2"],
  videos: ["ntsbAlaska"]
});
