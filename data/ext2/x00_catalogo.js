// Ampliación 2 (dic. 2026): enlaces y videos nuevos + función para sumar capítulos, preguntas y recursos
// sin reemplazar los recursos ya definidos en data/ext/eNN.js. Cargar después de data/ext/.
Object.assign(window.L, {
  faaRMH: ["FAA — Risk Management Handbook (FAA-H-8083-2A)", "https://www.faa.gov/regulationspolicies/handbooksmanuals/risk-management-handbook-faa-h-8083-2a", "Manual de gestión del riesgo: PAVE, 3P, IMSAFE, DECIDE, TEM y evaluación de riesgo personal."],
  ac13514B: ["FAA — AC 135-14B «Helicopter Air Ambulance Operations» (PDF)", "https://www.faa.gov/sites/faa.gov/files/2022-11/AC135-14B.pdf", "Circular de asesoramiento sobre operaciones HAA: análisis de riesgo, centros de control operacional, briefing a personal médico."],
  ecfr135L: ["eCFR — 14 CFR Part 135, Subpart L (Helicopter Air Ambulance)", "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-G/part-135/subpart-L", "Texto vigente de las secciones 135.601 a 135.621 (HTAWS, FDM, mínimos VFR, análisis de riesgo, briefing médico)."],
  hse81: ["USHST — Helicopter Safety Enhancement H-SE 81 (PDF)", "https://www.faa.gov/sites/faa.gov/files/2022-11/H-SE_81.pdf", "Mejora de los modelos de simulación para condiciones fuera de la envolvente: límites actuales de los simuladores."],
  fsfSD: ["Flight Safety Foundation — «Helicopter Group Offers Plan to Fight Spatial Disorientation» (2021)", "https://flightsafety.org/asw-article/helicopter-group-offers-plan-to-fight-spatial-disorientation/", "AeroSafety World: plan del USHST contra el VFR a IMC y la desorientación espacial."],
  vertIIMC: ["Vertical Magazine — «Avoiding IIMC»", "https://verticalmag.com/features/avoiding-iimc/", "Artículo sobre evitación de la entrada inadvertida en IMC."],
  skyHTAWS: ["SKYbrary — Helicopter Terrain Awareness and Warning System (HTAWS)", "https://www.skybrary.aero/articles/helicopter-terrain-awareness-and-warning-system-htaws", "Qué es el HTAWS, modos de alerta y limitaciones."],
  airbusTAWS: ["Airbus — «Safety Innovation #3: Terrain Awareness Warning System (TAWS)»", "https://www.airbus.com/en/newsroom/stories/2022-09-safety-innovation-3-terrain-awareness-warning-system-taws", "Historia y lógica del TAWS como barrera contra el CFIT."],
  caaCRM: ["UK CAA — Multi-pilot CRM: «Getting out of trouble»", "https://www.caa.co.uk/safety-initiatives/working-with-industry/human-factors/multi-pilot-crm-getting-out-of-trouble/", "Material de factores humanos y videos de CRM de la autoridad británica."],
  airmedCRM: ["AirMed&Rescue — «Crew resource management in air medical operations»", "https://www.airmedandrescue.com/latest/long-read/crew-resource-management-air-medical-operations", "CRM aplicado a tripulaciones aeromédicas (piloto, médico, enfermero)."],
  ehestHE1page: ["EASA — EHEST Leaflet HE 1 «Safety Considerations» (página oficial)", "https://www.easa.europa.eu/en/document-library/general-publications/ehest-leaflet-he-1-safety-considerations", "Página de descarga citada en «Documentos útiles» del boletín JST."],
  frances: ["Francisco Francés Torrontera — Seminario de vuelo en entornos áridos (2023)", "https://www.franciscofrancestorrontera.es/2023/07/seminario-de-vuelo.html", "Documento citado por el boletín JST en «Documentos útiles»."]
});
Object.assign(window.V, {
  crmHelideck: ["Helideck Crew Resource Management and Human Factors Training Program", "https://www.youtube.com/watch?v=GSIcQqZBOHo", "Programa de CRM y factores humanos para operaciones de helicubierta."],
  crmLessons: ["Crew Resource Management — Lessons from aviation", "https://www.youtube.com/watch?v=jjSzlXRdT3c", "Lecciones de CRM a partir de casos de aviación."],
  crmPersonalities: ["The Problem with Personalities (CRM Training Video)", "https://www.youtube.com/watch?v=bTZBZqdUGqI", "Video de entrenamiento CRM sobre estilos personales y gradiente de autoridad."],
  heliTAWS: ["Sandel Avionics HeliTAWS", "https://www.youtube.com/watch?v=JcF5EZ8AcMU", "Presentación de un HTAWS comercial (material del fabricante)."],
  g500hNight: ["Night time instrument approach in a helicopter with the Garmin G500H using synthetic vision", "https://www.youtube.com/watch?v=P0ay-kMYVu0", "Aproximación nocturna por instrumentos con visión sintética en helicóptero."],
  ntsbAlaska: ["Alaska Public Safety Helicopter Accident — NTSB Animation", "https://www.youtube.com/watch?v=o4QELOGXxPc", "Animación del NTSB de un accidente de helicóptero de seguridad pública en Alaska."],
  goNoGoAero: ["Go or No-Go? A Glimpse Into the Aero Bureau's Risk Management", "https://www.youtube.com/watch?v=39xf4fMTqxw", "Cómo una unidad aérea de seguridad pública evalúa el riesgo antes de cada vuelo."],
  goNoGoRT: ["The Go/No-Go Decision: Real-time decision making for pilots", "https://www.youtube.com/watch?v=TGQs9B87Zok", "Toma de decisiones en tiempo real antes y durante el vuelo."],
  fratTool: ["FRAT Tool Overview", "https://www.youtube.com/watch?v=kEPW0005WYA", "Presentación de una herramienta de evaluación de riesgo de vuelo (FRAT)."]
});
// Suma capítulos y preguntas (COURSE.extend) y agrega enlaces/videos/referencias sin duplicar ni borrar los existentes.
window.AMPLIAR = function (id, x) {
  COURSE.extend(id, { chapters: x.chapters || [], quiz: x.quiz || [] });
  const m = COURSE.modules.find((k) => k.id === id);
  m.res = m.res || {};
  ["refs", "links", "videos"].forEach((t) => {
    m.res[t] = m.res[t] || [];
    (x[t] || []).forEach((v) => { if (!m.res[t].includes(v)) m.res[t].push(v); });
  });
};

// Reemplazos de enlaces y videos que dejaron de responder en la verificación del 21/12/2026
// (video privado o eliminado, página movida). Se reemplazan aquí para no editar catalog.js.
Object.assign(window.V, {
  brownBR: ["Brown Out Dust Landing For PT Pick Up", "https://www.youtube.com/watch?v=5yanHiNMm7s", "Aterrizaje en polvo para recoger a un paciente (canal 911 Tactical Medicine). Reemplaza a un video del CBMDF que fue retirado."],
  sdTypes: ["VAI Spotlight on Safety: Spatial Disorientation — The Unforgiving Killer", "https://www.youtube.com/watch?v=akMbHJcwA3M", "Vertical Aviation International (ex HAI): desorientación espacial en helicópteros."],
  nvgRescue: ["Night Vision Goggles (NVG) on Bell 222", "https://www.youtube.com/watch?v=vHRS9dmlhWA", "Vuelo HEMS con NVG en un Bell 222."],
  bowtieMgmt: ["Bowtie Risk Management (TÜV Rheinland)", "https://www.youtube.com/watch?v=VsKgSDbHP3A", "Introducción a la gestión de riesgo con el método Bowtie."],
  bowtieBarrierMgmt: ["Why Use a Bowtie as a Risk Management Tool — Expert Talks (Enablon)", "https://www.youtube.com/watch?v=3QFntEraiiY", "Por qué usar el Bowtie para gestionar barreras de riesgo."]
});
Object.assign(window.L, {
  barsAbout: ["Flight Safety Foundation — Basic Aviation Risk Standard (BARS), página de recurso", "https://flightsafety.org/resource/basic-aviation-risk-standard/", "Descripción del programa BARS de la FSF."],
  haiIIMC: ["Vertical Aviation International — «A 360-Degree Approach to IIMC»", "https://verticalavi.org/magazine-articles/360-approach-iimc/", "Artículo de VAI (ex HAI) sobre decisión y entrada inadvertida en IMC."]
});
