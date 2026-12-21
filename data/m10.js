COURSE.add({
  id: "m10", n: 10, hours: 6,
  title: "Operación nocturna y entornos especiales",
  subtitle: "Noche, agua, nieve y montaña, humo y ceniza, urbano y yacimientos",
  objectives: [
    "Aplicar criterios específicos de planificación nocturna y selección de sitios",
    "Gestionar la operación sobre agua, nieve y montaña con referencias visuales limitadas",
    "Reconocer particularidades de operaciones en yacimientos petroleros y entornos urbanos",
    "Integrar medidas para humo, ceniza y viento"
  ],
  chapters: [
    {
      title: "Operación nocturna",
      html: `
<p>La noche reduce las claves visuales (luz ambiente, textura, horizonte). EHEST HE1 identifica como factores de riesgo la noche sin luna, la falta de rasgos del terreno y la existencia de horizontes falsos (luces lejanas). El caso LQ-FKA (13/11/2023, 22:25 h, noche) ocurrió con luces del campo, polvo y ausencia de un procedimiento nocturno específico; la autoridad provincial lo formalizó después.</p>
<h3>Principios</h3>
<ul>
<li><strong>Planificación</strong>: elegir sitios con <em>referencias lumínicas</em> pero sin encandilamiento; considerar luna y nubosidad.</li>
<li><strong>Reconocimiento</strong>: de noche el reconocimiento es más limitado; la altura mínima y el procedimiento de reconocimiento deben estar escritos en el MO.</li>
<li><strong>Procedimiento</strong>: al menos un sistema de ayuda (AFCS o NVG) y un tripulante con vigilancia exterior.</li>
<li><strong>Luces</strong>: faro de aterrizaje orientado y dosificado; si hay NVG, procedimiento específico de luces (ver M8).</li>
<li><strong>Altura de seguridad</strong>: la norma FAA 135.615 exige separación vertical de <strong>500 ft de noche</strong> (300 ft de día) respecto a obstáculos en ruta en operaciones VFR de HAA.</li>
</ul>
<h3>Ilusiones nocturnas</h3>
<p>Agujero negro, autocinesis, somatogravitatoria, horizonte falso (ver M1). Para el despegue y la aproximación desde zonas oscuras, <strong>instrumentos</strong> desde el inicio.</p>`
    },
    {
      title: "Agua, nieve, montaña y altitud",
      html: `
<h3>Sobre agua</h3>
<ul>
<li>Superficie sin textura (calma) e ilusión de movimiento por gotas.</li>
<li>Estacionario sobre agua con rociones: radar altímetro y piloto automático (si hay) con modo de altura/hover.</li>
<li>Referencia de objeto fijo (boya, embarcación) y deriva.</li>
<li>Equipamiento de flotación y entrenamiento HUET (ver plan de la Fase 3).</li>
</ul>
<h3>Nieve y montaña (Neuquén / cordillera)</h3>
<ul>
<li><strong>Flat light / whiteout atmosférico</strong>: terreno nevado y cielo cubierto sin contraste; vuelo con referencia a instrumentos y velocidad de seguridad.</li>
<li><strong>Whiteout por nieve levantada</strong>: aterrizar con referencias de contraste; velocidad y ángulo reducidos.</li>
<li><strong>Altitud-densidad</strong>: menor potencia disponible; estacionario alto puede no ser posible; preferir técnicas con velocidad.</li>
<li><strong>Viento orográfico</strong>: turbulencia, rotores; LTE más probable.</li>
<li><strong>Pendiente</strong>: riesgo de vuelco; usar técnica de aterrizaje en pendiente del RFM.</li>
</ul>
<h3>Observación FSF</h3>
<p>Los casos de whiteout se dan en <strong>aviación civil mucho más que el brownout</strong> (79 vs 1 en el registro NTSB 1978–2006), porque la nieve es común, incluso en entornos urbanos.</p>`
    },
    {
      title: "Humo, ceniza, yacimientos y entorno urbano",
      html: `
<h3>Humo y ceniza</h3>
<ul>
<li><strong>Incendios</strong> (norte y Patagonia): reducen visibilidad y contaminan; coordinación con el control aéreo de combate.</li>
<li><strong>Ceniza volcánica</strong> (Copahue, cordón patagónico): riesgo para motores, abrasión de parabrisas; evitar penetrar nubes de ceniza; consultar avisos VAAC.</li>
<li>Con humo denso, la visibilidad hacia adelante es mínima: aterrizar precautoriamente antes de entrar.</li>
</ul>
<h3>Yacimientos petroleros (YPF, Río Negro/Neuquén)</h3>
<ul>
<li>Locaciones de pozo con grava y polvo fino; plataformas con obstáculos (torres, líneas, tuberías).</li>
<li>Viento frecuente y fuerte: ayuda a dispersar la nube pero aumenta riesgo de LTE y turbulencia.</li>
<li>Coordinar con el supervisor del yacimiento: riego, retiro de objetos sueltos, balizamiento.</li>
</ul>
<h3>Entorno urbano (CABA, SAME Aéreo)</h3>
<ul>
<li>Helipuertos hospitalarios en techos con restos de polvo o material suelto; turbulencia de edificios.</li>
<li>Sitios improvisados (plazas, canchas, autopistas): obstáculos (cables, árboles, mobiliario), público.</li>
<li>Niebla y bruma frecuentes en la costa; <strong>techos bajos</strong>.</li>
<li>Luces de la ciudad: horizontes falsos y encandilamiento.</li>
</ul>
${H.info("Viento y presión", "<p>El viento moderado de frente es amigo del brownout (aleja la nube) pero enemigo en yacimientos con turbulencia. Evaluar caso por caso.</p>")}`
    }
  ],
  quiz: [
    { q: "El caso LQ-FKA ocurrió:", o: ["De día, en una zona de aterrizaje preparada y regada", "De noche, en un helipuerto iluminado con procedimiento aprobado", "De día, con viento fuerte y nieve", "De noche, con luces de campo y sin procedimiento nocturno específico"], a: 3, why: "El accidente fue nocturno, con iluminación improvisada y sin un procedimiento nocturno específico para ese tipo de operación." },
    { q: "En FAA 135.615, la separación vertical de obstáculos en ruta nocturna es de:", o: ["100 ft", "50 ft", "500 ft", "1000 ft"], a: 2, why: "Es el valor que el curso toma de 14 CFR 135.615 para la planificación de ruta nocturna." },
    { q: "La FSF registra mucho más whiteout que brownout civil porque:", o: ["Los helicópteros civiles evitan las zonas desérticas", "El polvo afecta solo a los aviones", "El whiteout es más fácil de reportar", "La nieve es común, incluso en zonas urbanas"], a: 3, why: "La nieve aparece en muchas regiones y entornos; el brownout civil está más acotado a suelos secos y sueltos." },
    { q: "Con ceniza volcánica se recomienda:", o: ["Penetrar la nube a máxima velocidad para acortar la exposición", "Volar por debajo de la nube de ceniza sin restricción", "Continuar si la visibilidad es mayor de 5 km", "Evitar penetrar nubes de ceniza y consultar los avisos VAAC"], a: 3, why: "La ceniza daña el motor y degrada la visibilidad; los centros VAAC informan dónde está." },
    { q: "En altura (altitud-densidad alta) conviene:", o: ["Preferir técnicas con velocidad", "Preferir el estacionario alto prolongado", "Preferir el aterrizaje vertical desde estacionario", "Aumentar la carga para mejorar la estabilidad"], a: 0, why: "Con altitud densidad alta sobra menos potencia: las técnicas con velocidad aprovechan la sustentación de traslación." },
    { q: "En yacimientos, el supervisor puede ayudar a:", o: ["Hacer de señalero sin capacitación previa", "Autorizar el despegue desde la locación", "Regar y retirar objetos sueltos", "Iluminar el sitio con vehículos dentro del perímetro"], a: 2, why: "El personal de la locación puede preparar el terreno; las decisiones de vuelo son de la tripulación." },
    { q: "Sobre agua calma conviene apoyarse en:", o: ["Radioaltímetro y piloto automático (si hay)", "La percepción visual del brillo del agua", "La altura barométrica del GPS", "Las olas como referencia de altura"], a: 0, why: "El agua calma no tiene textura y engaña sobre la altura: el radioaltímetro y el piloto automático dan referencias objetivas." }
  ]
});
