AMPLIAR("m12", {
  chapters: [
    {
      title: "Ampliación: qué puede y qué no puede enseñar el simulador",
      html: `
<p>El boletín pide practicar la pérdida de referencias “cuando las capacidades del simulador lo permitan, para familiarizar a las tripulaciones con las sensaciones asociadas a la pérdida de referencias visuales y con los efectos que sus acciones pueden generar sobre el control de la aeronave” (JST, 2026, §5.4.4). La condición “cuando las capacidades lo permitan” es importante.</p>
<h3>El límite reconocido por la propia industria</h3>
<p>El USHST, en su mejora de seguridad H-SE 81, reconoce que “los modelos actuales no son precisos en los regímenes de vuelo en el borde y fuera de la envolvente” y propone mejorarlos para lograr simulaciones “más realistas y de mayor fidelidad” de esas condiciones (USHST, H-SE 81). Traducido al DVE: el simulador es excelente para entrenar el cambio a instrumentos, los callouts y el procedimiento de IIMC, pero puede no reproducir con fidelidad la nube de polvo, el efecto suelo cerca del vuelco o el anillo de vórtice.</p>
<table>
<tr><th>Objetivo</th><th>Simulador / FTD</th><th>Vuelo real</th></tr>
<tr><td>Transición visual → instrumentos</td><td>Muy adecuado</td><td>Con visor limitador y piloto de seguridad</td></tr>
<tr><td>Callouts y CRM con equipo completo</td><td>Muy adecuado</td><td>Adecuado</td></tr>
<tr><td>Recuperación de IIMC y actitudes inusuales</td><td>Muy adecuado (sin riesgo)</td><td>Solo con margen de altura y según el MO</td></tr>
<tr><td>Aterrizaje directo sin estacionario</td><td>Útil para el procedimiento</td><td>Necesario para la destreza (JST §5.4.4)</td></tr>
<tr><td>Comportamiento cerca del suelo, vuelco, anillo de vórtice</td><td>Fidelidad limitada (H-SE 81)</td><td>Solo demostración con instructor, a altura segura</td></tr>
</table>
<h3>Ejemplo trabajado: registrar una sesión para que sirva al SMS</h3>
${H.call("Fecha · Tripulación · Medio (FFS/FTD/vuelo)\nEscenario: aterrizaje en cancha de tierra, noche, AW109E\nAltura de decisión briefeada: 20 ft\nResultado: aborto ejecutado a 28 ft por pérdida de visual ✔\nDesvíos: deriva 3 m no cantada por el monitor ✖\nAcción: repetir con énfasis en callout de deriva\nIndicador SMS: % de abortos ejecutados según briefing")}
<p>El registro deja una huella que el SMS puede sumar: si en varias tripulaciones aparece el mismo desvío (por ejemplo, la deriva no cantada), el problema no es individual sino del procedimiento o del entrenamiento, y se corrige en el programa.</p>`
    }
  ],
  quiz: [
    { q: "Según el USHST (H-SE 81), los modelos actuales de simulación:", o: ["Reproducen perfectamente el vuelco dinámico", "No son precisos en el borde y fuera de la envolvente", "Reemplazan al vuelo real", "No sirven para IIMC"], a: 1, why: "Fuera de la envolvente el modelo pierde fidelidad: el simulador es valioso para procedimientos, no para el comportamiento en el límite." },
    { q: "El objetivo de entrenamiento más adecuado para el simulador es:", o: ["La destreza final del toque en tierra suelta", "El comportamiento exacto cerca del vuelco", "La preparación del terreno", "La transición a instrumentos y el procedimiento de IIMC"], a: 3, why: "Donde el simulador es fiable: transición a instrumentos y procedimiento de IIMC." }
  ],
  refs: ["USHST. Helicopter Safety Enhancement H-SE 81, <em>Improve Simulator Modeling for Outside-the-Envelope Flight Conditions</em>.", "JST (2026). Boletín DVE, §5.4.4."],
  links: ["hse81"],
  videos: []
});
