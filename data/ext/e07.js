COURSE.extend("m07", {
  chapters: [
    {
      title: "Explicación ampliada: la cabina como equipo en la fase crítica",
      html: `
<p>El boletín (§5.1) subraya la coordinación en cabina como una de las cuatro capacidades de entrenamiento: <strong>confianza, toma de decisiones, coordinación de cabina y conocimiento de sistemas</strong><sup>[1]</sup>. En DVE, el tiempo es de segundos; por eso la coordinación debe ser estandarizada y breve.</p>
<h3>Briefing estándar (modelo)</h3>
<ol>
<li><strong>Sitio</strong>: tipo de suelo, viento, obstáculos, escape.</li>
<li><strong>Técnica</strong>: cuál y por qué; potencia disponible.</li>
<li><strong>Altura de decisión</strong> y callout de transición.</li>
<li><strong>Aborto</strong>: dirección, altura mínima, quién avisa.</li>
<li><strong>Roles</strong>: quién vigila el exterior, quién los instrumentos.</li>
<li><strong>Silencio de cabina</strong> en la fase crítica (médico incluido).</li>
</ol>
<h3>Callouts: ejemplo</h3>
${H.call("ATO: 'Cien pies, sin nube'\nATO: 'Sesenta, polvo adelante'\nPiloto: 'Instrumentos'\nATO: 'Veinte, derecha dos, sin obstáculos'")}
<h3>CRM y TEM</h3>
<p>El modelo de amenazas y errores (TEM) anticipa amenazas (polvo, presión de misión), errores (corrección equivocada) y estados indeseados (deriva, descenso no deseado). El CRM sirve para detectarlos y corregirlos a tiempo<sup>[2]</sup>.</p>
${H.key("Autoridad y comunicación", "<p>Cualquier miembro puede decir “abortamos” o “atención, deriva”. Esta cultura debe ser explícita en el briefing.</p>")}`
    },
    {
      title: "Casos analizados: fallas de coordinación",
      html: `
<p>En LQ-FKA, el análisis de la JST señaló un señalero con capacitación limitada y comunicaciones radiales insuficientes<sup>[1]</sup>. Es un ejemplo de que la coordinación con tierra es parte del sistema, no un detalle.</p>
${H.info("Actividad", "<p>Redactá en cinco líneas el briefing que usarías para un aterrizaje nocturno en un yacimiento con suelo suelto.</p>")}`
    }
  ],
  quiz: [
    { q: "Las cuatro capacidades de entrenamiento del boletín incluyen:", o: ["Destreza manual, velocidad de reacción, resistencia y visión", "Confianza, decisión, coordinación de cabina y conocimiento de sistemas", "Navegación, comunicaciones, meteorología y cálculo de peso", "Liderazgo, disciplina, experiencia de vuelo y habilitaciones"], a: 1, why: "Son las cuatro capacidades del boletín." },
    { q: "En la fase crítica de aterrizaje, el médico debe:", o: ["Avisar al piloto el estado del paciente", "Coordinar por radio con el señalero", "Ayudar a buscar referencias", "Mantener silencio de cabina"], a: 3, why: "En la fase crítica la conversación no operacional distrae; el médico solo habla ante una emergencia." },
    { q: "Un callout estandarizado de transición debe definirse:", o: ["Al aparecer la nube", "Después de la maniobra, en el debriefing", "Solo si el piloto lo pide", "En el briefing, antes de la maniobra"], a: 3, why: "Si se define antes, cada uno sabe qué decir y qué hacer cuando aparece la nube." }
  ],
  res: {
    refs: ["JST (2026). Boletín DVE, §5.1 y §5.4.4.", "FAA / EASA. Material de CRM y TEM."],
    links: ["jst", "ehest1", "faasafety", "skybrary", "skyRisk", "fsf", "hai", "icao"],
    videos: ["hemsAbort", "hemsShift", "hemsTool", "unusual2", "iimcPilot"]
  }
});
