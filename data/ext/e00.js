COURSE.extend("m00", {
  chapters: [
    {
      title: "Explicación ampliada: la cadena causal del DVE",
      html: `
<p>Para entender por qué los accidentes por DVE se repiten aun con pilotos experimentados, conviene mirar la <strong>cadena causal completa</strong>, no solo el momento del impacto. Casi todos los eventos siguen la misma secuencia de seis eslabones; cada uno es una oportunidad de interrumpirla.</p>
${H.fig(`<svg class="fig" viewBox="0 0 700 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cadena causal del DVE">
<rect width="700" height="150" fill="#fff"/>
<g font-size="11" font-family="Segoe UI,Arial" text-anchor="middle">
<rect x="6" y="30" width="105" height="60" rx="8" fill="#eaf1ff" stroke="#003087"/><text x="58" y="55" font-weight="700">1 Condiciones</text><text x="58" y="72">suelo, viento, luz</text>
<rect x="124" y="30" width="105" height="60" rx="8" fill="#eaf1ff" stroke="#003087"/><text x="176" y="55" font-weight="700">2 Decisión</text><text x="176" y="72">sitio y técnica</text>
<rect x="242" y="30" width="105" height="60" rx="8" fill="#fff4e5" stroke="#ff6600"/><text x="294" y="55" font-weight="700">3 Nube</text><text x="294" y="72">pérdida de visual</text>
<rect x="360" y="30" width="105" height="60" rx="8" fill="#fff4e5" stroke="#ff6600"/><text x="412" y="55" font-weight="700">4 Ilusión</text><text x="412" y="72">desorientación</text>
<rect x="478" y="30" width="105" height="60" rx="8" fill="#fdeaea" stroke="#c62828"/><text x="530" y="55" font-weight="700">5 Acción</text><text x="530" y="72">corrección errónea</text>
<rect x="596" y="30" width="95" height="60" rx="8" fill="#fdeaea" stroke="#c62828"/><text x="643" y="55" font-weight="700">6 Contacto</text><text x="643" y="72">vuelco / daño</text>
</g>
<g stroke="#5b6679" stroke-width="2" fill="#5b6679"><path d="M111 60h12"/><path d="M229 60h12"/><path d="M347 60h12"/><path d="M465 60h12"/><path d="M583 60h12"/></g>
<text x="176" y="125" font-size="11" fill="#1b8a4b" text-anchor="middle">Prevención: eslabones 1–2</text>
<text x="412" y="125" font-size="11" fill="#c62828" text-anchor="middle">Recuperación: eslabones 3–5</text>
</svg>`, "Cadena causal esquemática. La prevención actúa antes de la nube; la recuperación, durante.")}
<h3>Eslabón 1–2: lo que se decide antes de la nube</h3>
<p>El boletín de la JST insiste en que los factores externos —terreno, diseño de la zona, meteorología y configuración de la aeronave— “deben ser considerados en la etapa de planificación y evaluación de riesgos previos al vuelo”<sup>[1]</sup>. Esto es clave: <em>la probabilidad de un brownout se define en buena parte antes del despegue</em>. En el caso LQ-FKA, la investigación señaló omisiones en la planificación (sin riego previo, sin análisis del fenómeno, sin procedimiento nocturno) antes que errores de pilotaje<sup>[1]</sup>.</p>
<h3>Eslabón 3–4: la nube y la ilusión</h3>
<p>Una vez que se forma la nube, el piloto pasa de un entorno rico en referencias a uno casi sin ellas, y el cerebro intenta rellenar el vacío con información de otros sentidos. Por eso aparecen el horizonte inclinado falso, la sensación de deriva o la guiñada inadvertida. La FSF resume que el inicio del IMC por polvo o nieve es “instantáneo” y que puede ocurrir al final de una aproximación aparentemente sin amenazas, lo que <em>agrava la desorientación por la sorpresa</em><sup>[2]</sup>.</p>
<h3>Eslabón 5–6: la corrección y el contacto</h3>
<p>El patrón repetido es que el piloto <strong>corrige lo que siente</strong> (nivelar un “horizonte” inclinado, frenar una “deriva” inexistente) y el helicóptero termina en una actitud o desplazamiento real que no existía. Con el tren cerca del suelo, el margen es de centímetros: un patín que engancha produce vuelco dinámico; un toque con deriva sube el momento de mástil; un contacto brusco daña el tren.</p>
<h3>Cinco ideas erróneas frecuentes</h3>
<table>
<tr><th>Idea errónea</th><th>Realidad</th></tr>
<tr><td>“El brownout es un problema de desiertos y de militares.”</td><td>Ocurre en cualquier suelo fino y seco: un campo de fútbol de tierra (LQ-FKA) o un campo de béisbol (Cibecue) bastan. El whiteout civil es mucho más frecuente que el brownout en los registros del NTSB<sup>[2]</sup>.</td></tr>
<tr><td>“Si lo conozco, no me sorprende.”</td><td>En Cibecue el piloto conocía el sitio y había encontrado polvo antes; la nube igual se formó<sup>[2]</sup>.</td></tr>
<tr><td>“Con más horas de vuelo estoy protegido.”</td><td>LQ-BHT (&gt;1000 h), LQ-ZPR (&gt;2200 h) y LQ-FKA (&gt;1800 h)<sup>[1]</sup>.</td></tr>
<tr><td>“Si hay IFR habilitado, el IIMC no me afecta.”</td><td>Cerca de la mitad de los pilotos de los accidentes de IIMC analizados tenían habilitación instrumental<sup>[3]</sup>.</td></tr>
<tr><td>“Lo mejor es quedarme en estacionario hasta que se aclare.”</td><td>El estacionario bajo prolonga la exposición y recircula más polvo; el boletín recomienda técnicas con velocidad o sin estacionario<sup>[1]</sup>.</td></tr>
</table>
${H.src("[1] JST, BSO «Helicópteros: entornos visuales degradados» (2026) · [2] FSF, «Blind» (2006) · [3] AOPA, «Recover and Reverse» (2017). Detalle en el capítulo de recursos.")}`
    },
    {
      title: "Ejemplos trabajados: tiempo y distancia en juego",
      html: `
<p>Los números ayudan a dimensionar por qué la decisión debe estar tomada <strong>antes</strong> de la nube. Conversión útil: <strong>1 kt ≈ 1,69 ft/s</strong> y <strong>60 ft/min = 1 ft/s</strong>.</p>
<h3>Ejemplo 1 — ¿Cuánto es “56 segundos”?</h3>
<p>Si un helicóptero vuela a 100 kt (169 ft/s) cuando entra en IMC y el promedio hasta el impacto es de 56 s<sup>[1]</sup>, recorre:</p>
${H.call("169 ft/s × 56 s ≈ 9.450 ft ≈ 2,9 km\nA 80 kt (135 ft/s): ≈ 7.560 ft ≈ 2,3 km")}
<p><strong>Lectura:</strong> la distancia es corta; cualquier decisión (virar, subir, engranar el AFCS) debe ejecutarse en los primeros segundos y casi sin pensar. De ahí el valor del entrenamiento y de los procedimientos escritos.</p>
<h3>Ejemplo 2 — La ventana de un brownout (caso tipo Cibecue)</h3>
<p>Aproximación a 10 kt (16,9 ft/s) con régimen de 350 ft/min (5,8 ft/s). La nube aparece a 20 ft AGL (en el rango de 10–20 ft de la FSF<sup>[2]</sup>):</p>
${H.call("Tiempo hasta el suelo: 20 ft ÷ 5,8 ft/s ≈ 3,4 s\nDistancia recorrida en ese tiempo: 16,9 ft/s × 3,4 s ≈ 58 ft (≈ 17,5 m)\nSi la nube aparece a 10 ft: ≈ 1,7 s y ≈ 29 ft")}
<p><strong>Lectura:</strong> entre que se pierde la visual y se toca el suelo pasan <em>menos de 4 segundos</em> y la aeronave avanza decenas de pies. No hay tiempo para “evaluar la situación”: solo para ejecutar el plan decidido en el briefing (continuar a régimen controlado o potencia y ascenso por instrumentos).</p>
<h3>Ejemplo 3 — Ángulo de senda de la aproximación alta</h3>
<p>El boletín propone 300–400 ft/min con velocidad cercana a la de traslación efectiva<sup>[3]</sup>. Con 350 ft/min y 40 kt:</p>
${H.call("Régimen vertical: 350 ft/min = 5,83 ft/s\nVelocidad: 40 kt = 67,5 ft/s\nÁngulo de senda ≈ arctan(5,83 ÷ 67,5) ≈ 4,9°\nDesde 250 ft: 250 ÷ 5,83 ≈ 43 s y ≈ 2.900 ft (≈ 880 m) de recorrido")}
<p>Con 300 ft/min y 30 kt el ángulo sube a ≈ 5,6°. Estos ángulos son <strong>más tendidos que una aproximación normal a estacionario</strong> (que suele ser bastante más empinada), y por eso la nube queda detrás. Los valores son ilustrativos: la velocidad y el régimen reales deben respetar el diagrama H-V y el RFM.</p>
<h3>Ejemplo 4 — Cuánto dura un estacionario alto</h3>
<p>Descenso vertical desde 100 ft a menos de 300 ft/min: 100 ÷ 5 ft/s = <strong>20 s o más</strong> en estacionario<sup>[3]</sup>. Esa es la exposición a deriva, guiñada, viento y (a baja altura) nube, frente a unos pocos segundos de una corrida.</p>
<h3>Ejercicio propuesto</h3>
<p>Para un sitio de tu zona: ¿a qué altura esperás que aparezca la nube? ¿Qué velocidad y régimen llevarías? Calculá tiempo y distancia hasta el contacto y verificá si hay espacio y obstáculos en esa distancia.</p>`
    },
    {
      title: "Casos y estudios analizados: CAA Paper 2007/03, S-92 (2019) y AS350 (2015)",
      html: `
<h3>Estudio CAA Paper 2007/03 (QinetiQ para la CAA del Reino Unido)</h3>
<p>Este informe revisó datos de accidentes de 1975 a 2004 y halló que la degradación de las claves visuales y la desorientación espacial fueron las causas principales en <strong>53 casos con 100 fallecidos</strong>, y que, según el resumen consultado, esa familia de accidentes es la <strong>mayor causa de accidentes fatales de helicópteros pequeños</strong><sup>[4]</sup>. Además relacionó la calidad de las claves visuales con las cualidades de manejo de la aeronave (concepto de <em>Useable Cue Environment</em>, ADS-33): cuanto <em>menos estable</em> es el helicóptero, <em>más</em> claves visuales necesita el piloto para controlarlo<sup>[4][5]</sup>.</p>
<p><strong>Implicancia práctica:</strong> un helicóptero sin estabilización (sin SAS/AFCS) en un DVE exige más del piloto que uno con retención de actitud. Conocer qué ayudas tiene cada matrícula de la flota (ver M13) es parte del análisis de riesgo.</p>
<h3>Casos referenciados en SKYbrary (lectura recomendada)</h3>
<p>SKYbrary reúne fichas de eventos relevantes. Dos de ellas, tal como las describe el sitio:</p>
<ul>
<li><strong>S-92 cerca de una plataforma offshore, ESE de Halifax, Canadá (2019)</strong>: la ficha indica que la tripulación no controló de forma segura el estado de energía de la aeronave en un entorno visual degradado, lo que permitió entrar en una condición de vortex ring<sup>[6]</sup>. Es un ejemplo de cómo un DVE puede encadenar otro fenómeno aerodinámico (VRS, M2). Informe del TSB de Canadá A19A0055<sup>[7]</sup>.</li>
<li><strong>AS350 en Rusia (2015)</strong>: la ficha atribuye el accidente a desorientación espacial y whiteout de suelo sobre un río cubierto de hielo, un ejemplo de pérdida de referencias sin rotor involucrado en la nube (terreno sin contraste).</li>
</ul>
${H.warn("Cómo usar estas fichas", "<p>Los datos anteriores provienen de los resúmenes públicos de SKYbrary. Para análisis formal, leer los informes completos (TSB y la autoridad que corresponda): estos resúmenes no incluyen todos los factores contribuyentes.</p>")}
<h3>Actividad: lectura guiada</h3>
<ol>
<li>Abrí la ficha del S-92 y el informe A19A0055 (ver recursos). Identificá: fase de vuelo, qué claves visuales se perdieron, qué automatización estaba disponible y qué barreras fallaron.</li>
<li>Dibujá un Bowtie con el DVE como evento central y marcá qué control habría interrumpido la cadena (¿técnica?, ¿procedimiento?, ¿AFCS?, ¿CRM?).</li>
<li>Escribí una frase que resuma la lección para un piloto HEMS de Modena.</li>
</ol>`
    }
  ],
  quiz: [
    { q: "Según la cadena causal del DVE presentada, la prevención actúa principalmente en:", o: ["El eslabón de recuperación, dentro de la nube", "Los eslabones de condiciones y decisión (antes de la nube)", "El momento del contacto con el suelo", "El análisis posterior al accidente"], a: 1, why: "Prevenir es cortar la cadena antes de que se forme la nube: en las condiciones del sitio y en la decisión de aterrizar." },
    { q: "Si la nube aparece a 20 ft con un descenso de 350 ft/min, el tiempo hasta el suelo es aproximadamente:", o: ["Unos 10 segundos", "Unos 3,4 segundos", "Unos 20 segundos", "Menos de 1 segundo"], a: 1, why: "350 ft/min = 5,8 ft/s; 20 ÷ 5,8 ≈ 3,4 s." },
    { q: "Una aproximación alta de 350 ft/min a 40 kt corresponde a un ángulo de senda de aproximadamente:", o: ["15°", "5°", "10°", "2°"], a: 1, why: "40 kt ≈ 4050 ft/min de avance; 350 ÷ 4050 ≈ 0,086, que corresponde a un ángulo de unos 5°." },
    { q: "El CAA Paper 2007/03 vincula la calidad de las claves visuales con:", o: ["La potencia disponible del motor", "Las cualidades de manejo (estabilidad) de la aeronave", "La altura del helipuerto sobre el terreno", "La experiencia del piloto"], a: 1, why: "El estudio relaciona la calidad de las claves visuales con la estabilidad que necesita la aeronave: peores claves exigen una aeronave más estable." },
    { q: "¿Cuál es una idea errónea frecuente sobre el brownout?", o: ["Que ocurre en cualquier suelo fino y seco", "Que el estacionario prolongado lo agrava", "Que solo afecta a desiertos y militares", "Que la experiencia no protege"], a: 2, why: "Cualquier suelo fino y seco puede generar brownout, también en operaciones civiles como HEMS." }
  ],
  res: {
    refs: [
      "Junta de Seguridad en el Transporte (2026). <em>Boletín de Seguridad Operacional. Helicópteros: entornos visuales degradados</em>, §3 y §4.",
      "Rash, C. E. (2006). «Blind». <em>AviationSafetyWorld</em>, Flight Safety Foundation, dic. 2006, pp. 44–46.",
      "AOPA (2017). Schiff, B. «Recover and Reverse» (citando el white paper HAI/GAMA/AHS/AEA de 2015); AIN (2021), webinar HAI (Tim Tucker, 56 s).",
      "CAA Paper 2007/03, <em>Helicopter Flight in Degraded Visual Conditions</em> (QinetiQ para la UK CAA), según resumen de SKYbrary y la CAA.",
      "ADS-33 (Aeronautical Design Standard), concepto de Useable Cue Environment, citado en CAA Paper 2007/03.",
      "SKYbrary. Ficha «S92, vicinity of Offshore Platform east southeast of Halifax Canada, 2019».",
      "TSB Canadá. Informe de investigación A19A0055 (alojado en SKYbrary)."
    ],
    links: ["jst", "jstLQFKA", "jstRSO", "fsfBlind", "skyCAA", "caa", "skyS92", "skyTSB", "skybrary", "ehest1", "aopaRecover", "icao"],
    videos: ["brownExplained", "brownManage", "whiteLanding", "iimc56", "iimcGeneral", "sdOverview", "brownBR"]
  }
});
