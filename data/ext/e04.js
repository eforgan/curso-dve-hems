COURSE.extend("m04", {
  chapters: [
    {
      title: "Explicación ampliada: de la lista de verificación a la decisión",
      html: `
<p>La gestión del riesgo no es llenar una planilla: es <strong>cambiar la decisión</strong> cuando la planilla lo indica. EHEST propone una lista de 19 ítems; si se marcan entre 1 y 9, la recomendación es no volar<sup>[1]</sup>. La clave es que el ítem pese <em>antes</em> de que la presión de misión lo relativice.</p>
<h3>Ejemplo trabajado: puntaje de riesgo de una misión</h3>
<table>
<tr><th>Factor</th><th>Valor</th><th>Observación</th></tr>
<tr><td>Suelo suelto, sin riego</td><td>+3</td><td>Amenaza principal</td></tr>
<tr><td>Viento calmo</td><td>+2</td><td>La nube no se desplaza</td></tr>
<tr><td>Noche, sin NVG</td><td>+3</td><td>Pérdida de claves</td></tr>
<tr><td>Piloto con poca práctica reciente</td><td>+2</td><td>Control degradado</td></tr>
<tr><td>ATO entrenado y señalero</td><td>−2</td><td>Control activo</td></tr>
<tr><td>Sitio alternativo disponible</td><td>−1</td><td>Mitigación</td></tr>
<tr><td><strong>Total</strong></td><td><strong>+7</strong></td><td>Por encima de umbral sugerido (≥6): mitigar o declinar</td></tr>
</table>
<p>Los valores y umbrales son <em>didácticos</em>; el FRAT oficial de Modena debe definirlos el SMS. El modelo de referencia FAA exige una planilla firmada y conservada 90 días (14 CFR 135.617)<sup>[2]</sup>.</p>
<h3>Cómo se aplica el Bowtie</h3>
<p>Ante cada ítem de la planilla, preguntar: ¿qué control lo cubre?, ¿está activo?, ¿quién lo verifica? Esto vincula el FRAT con BARS (M13).</p>
<h3>Presión de misión: la trampa</h3>
<p>Los análisis HEMS muestran que el factor más ligado a vuelos en condiciones inadecuadas no es la falta de información, sino la presión de completar la misión. La regla de Modena: <strong>ninguna emergencia médica justifica crear una segunda emergencia aeronáutica</strong><sup>[3]</sup>.</p>
${H.warn("Sesgos a vigilar", "<ul><li>Plan de continuación (seguir porque ya se empezó)</li><li>Normalización de la desviación (“siempre lo hacemos”)</li><li>Sesgo de confirmación (buscar datos que apoyen ir)</li></ul>")}`
    },
    {
      title: "Casos analizados: decisiones antes del despegue",
      html: `
<h3>Big Trout Lake (whiteout)</h3>
<p>En un aterrizaje sobre nieve y luz plana, la pérdida de contraste produjo un accidente. La gestión previa habría incluido evaluar la posibilidad de luz plana y definir una técnica y altura de decisión (ver M5)<sup>[4]</sup>.</p>
<h3>Zaleski</h3>
<p>Caso incluido en el módulo 11; revisarlo con la lista EHEST en mano y preguntarse qué ítems habrían estado marcados antes del vuelo.</p>
${H.info("Ejercicio", "<p>Aplicá la lista EHEST de 19 ítems a una misión real reciente (anonimizada). ¿Cuántos ítems marcaste? ¿Qué cambió en la decisión?</p>")}`
    }
  ],
  quiz: [
    { q: "En la lista EHEST, si se marcan entre 1 y 9 ítems, la recomendación es:", o: ["No volar", "Volar con precaución", "Volar solo de día", "Volar con un segundo piloto"], a: 0, why: "EHEST HE1: si se marca alguno de los factores 1 a 9, la experiencia indica que el vuelo no debería emprenderse." },
    { q: "Según 14 CFR 135.617 (referencia FAA), la planilla de riesgo previo al vuelo debe:", o: ["Descartarse tras el vuelo", "Conservarse solo si hubo un incidente", "Hacerse en forma verbal con el despachante", "Estar firmada y conservarse 90 días"], a: 3, why: "La norma exige registrar el análisis de riesgo previo al vuelo y conservarlo 90 días." },
    { q: "Un control activo en una planilla de riesgo:", o: ["Aumenta el puntaje de riesgo", "No modifica el puntaje", "Reduce el puntaje de riesgo", "Reemplaza la decisión del piloto"], a: 2, why: "Una mitigación aplicada (por ejemplo, regar el sitio) baja el puntaje; la decisión sigue siendo de la tripulación." },
    { q: "El plan de continuación es un sesgo que consiste en:", o: ["Cambiar de plan ante cualquier duda menor, sin evaluar", "Delegar la decisión en otro tripulante por inseguridad", "Omitir las listas de chequeo cuando hay apuro", "Seguir con el plan original aunque las condiciones cambiaron"], a: 3, why: "Es la tendencia a continuar lo planeado a pesar de las señales de que ya no es seguro." }
  ],
  res: {
    refs: [
      "EHEST. <em>HE1</em>: lista de verificación de riesgo (1–19).",
      "FAA. 14 CFR 135.617 — Preflight risk analysis, Subparte L.",
      "Modena CEAC. <em>Contenido 01 — Piloto Aeroevacuador</em>, Módulo II, cap. 5.",
      "Junta de Seguridad en el Transporte (2026). Boletín DVE, §4."
    ],
    links: ["ehest1", "cfr617", "cfr615", "cfr609", "fedreg", "faaN72EX", "skyRisk", "fsf", "ushst", "hai", "asrs"],
    videos: ["hemsAbort", "hemsShift", "hemsWeather", "unusual", "iimcAvoidTO", "iimcAvoidAfter"]
  }
});
