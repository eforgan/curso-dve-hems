COURSE.extend("m09", {
  chapters: [
    {
      title: "Explicación ampliada: IIMC, los primeros segundos",
      html: `
<p>La entrada inadvertida en IMC (IIMC) es una de las mayores causas de accidentes fatales en helicópteros. Los datos citados por HAI/USHST y AIN indican un promedio de <strong>56 segundos</strong> entre entrar en IMC y el accidente; otras fuentes dan rangos de 45 s a 2,5 min<sup>[1]</sup>. Cerca de la mitad de los pilotos de los accidentes analizados por AOPA tenían habilitación instrumental<sup>[2]</sup>.</p>
<h3>Secuencia de recuperación (modelo)</h3>
<ol>
<li><strong>Reconocer</strong>: “IMC”. Pasar a instrumentos de inmediato.</li>
<li><strong>Controlar</strong>: actitud (horizonte artificial), potencia, compensador.</li>
<li><strong>Estabilizar</strong>: viraje a rumbo seguro o ascenso recto; engranar AFCS si existe.</li>
<li><strong>Comunicar</strong>: ATC/Despacho; declarar urgencia/emergencia.</li>
<li><strong>Decidir</strong>: salida de IMC (ascenso/descenso/viraje) según altura de seguridad.</li>
</ol>
<h3>Ejemplo trabajado: distancia en 56 s</h3>
<p>A 100 kt se recorren ≈ 9.450 ft (≈ 2,9 km); a 80 kt, ≈ 2,3 km (ver M0). Cualquier maniobra debe iniciarse en los primeros 5–10 s.</p>
<h3>Prevención</h3>
<ul>
<li>Disparadores de decisión temprana: techo descendente, visibilidad cercana al mínimo, tormentas.</li>
<li>Aterrizaje precautorio con tiempo.</li>
<li>Entrenamiento recurrente instrumental<sup>[3]</sup>.</li>
</ul>
${H.warn("Regla de oro", "<p>La mejor recuperación de IIMC es no entrar: decidir <em>antes</em> y sin presión de misión.</p>")}`
    },
    {
      title: "Casos analizados: S-76B (Calabasas) y S-92 (Halifax)",
      html: `
<p><strong>S-76B (NTSB/AAR-21/01)</strong>: decisión de continuar VFR hacia IMC, desorientación y pérdida de control; supervisión de SMS inadecuada del operador como factor contribuyente<sup>[4]</sup>.</p>
<p><strong>S-92 (Halifax, 2019)</strong>: según SKYbrary, la tripulación no controló de forma segura el estado de energía en un entorno visual degradado, lo que permitió el vortex ring<sup>[5]</sup>.</p>
${H.info("Pregunta guía", "<p>¿Qué señal temprana existía en cada caso, y qué control (M13) la habría convertido en decisión?</p>")}`
    }
  ],
  quiz: [
    { q: "El promedio citado entre entrada en IMC y el accidente es de:", o: ["3 minutos", "15 segundos", "10 minutos", "56 segundos"], a: 3, why: "Cifra de HAI/USHST citada en AIN (2021); AOPA da un rango de 45 s a 2,5 min." },
    { q: "Primer paso de la recuperación de IIMC:", o: ["Girar 180° mirando afuera", "Descender para recuperar la visual", "Reconocer y pasar a instrumentos", "Llamar a la base para pedir información"], a: 2, why: "Sin reconocer la situación no se reacciona; el primer paso es admitir el IMC y volar por instrumentos." },
    { q: "La mejor recuperación de IIMC es:", o: ["Acelerar para salir rápido", "Descender hasta ver el suelo", "No entrar: decidir antes", "Girar de inmediato hacia atrás"], a: 2, why: "La mejor recuperación es la que no hace falta: decidir antes de entrar." },
    { q: "Aproximadamente qué proporción de pilotos accidentados por IIMC tenían habilitación instrumental (AOPA)?", o: ["Casi ninguno", "Cerca de la mitad", "Prácticamente todos", "Uno de cada diez"], a: 1, why: "La habilitación instrumental por sí sola no protege; cerca de la mitad la tenía." }
  ],
  res: {
    refs: ["HAI/USHST; AIN (2021). Dato de 56 s.", "AOPA (2017). «Recover and Reverse».", "EASA. Safety Information sobre UIMC.", "NTSB/AAR-21/01.", "SKYbrary / TSB A19A0055."],
    links: ["ushst", "hai", "haiIIMC", "ain", "aopaRecover", "easaUIMC", "airbusIIMC", "bellIIMC", "ntsbS76", "ntsbAAR2101", "skyS92", "skyTSB"],
    videos: ["iimc56", "iimcOthers", "iimcGeneral", "iimcAvoidTO", "iimcAvoidAfter", "iimcRecover", "iimcVuichard", "iimcAirbus", "iimcPilot", "iimcImminent", "iimcVictoria", "iimcATSB"]
  }
});
