// Estructura base del curso. Cada archivo mNN.js agrega un módulo con COURSE.add({...})
window.COURSE = {
  title: "Vuelo HEMS en Entornos Visuales Degradados (DVE)",
  org: "Modena CEAC — Gruppo Modena",
  passMark: 0.8,
  modules: [],
  annexes: [],
  add(m) { this.modules.push(m); },
  addAnnex(a) { this.annexes.push(a); },
  // Amplía un módulo ya definido: agrega capítulos, preguntas y recursos (links/videos/refs por clave de catalog.js)
  extend(id, x) {
    const m = this.modules.find((k) => k.id === id);
    if (!m) throw new Error("módulo inexistente: " + id);
    (x.chapters || []).forEach((c) => m.chapters.push(c));
    (x.quiz || []).forEach((q) => m.quiz.push(q));
    if (x.res) m.res = x.res;
  },
  // Agrega al final de cada módulo el capítulo «Recursos» (idempotente)
  finalize() {
    this.modules.forEach((m) => {
      if (m.res && !m._resDone) { m.chapters.push({ title: "Recursos: documentos, organizaciones y videos", html: H.res(m.res) }); m._resDone = true; }
    });
  }
};
// Helpers de maquetación usados por los módulos
window.H = {
  info: (t, b) => `<div class="box info"><strong class="t">${t}</strong>${b}</div>`,
  warn: (t, b) => `<div class="box warn"><strong class="t">${t}</strong>${b}</div>`,
  key: (t, b) => `<div class="box key"><strong class="t">${t}</strong>${b}</div>`,
  danger: (t, b) => `<div class="box danger"><strong class="t">${t}</strong>${b}</div>`,
  call: (t) => `<div class="callout">${t}</div>`,
  fig: (svg, cap) => `${svg}<div class="figcap">${cap}</div>`,
  src: (t) => `<p class="meta">Fuente: ${t}</p>`,
  // Capítulo de recursos: {links:[claves de L], videos:[claves de V], refs:[textos]}
  res: (r) => {
    const li = (a) => `<li><a href="${a[1]}" target="_blank" rel="noopener">${a[0]}</a><br><span class="meta">${a[2]}</span></li>`;
    let h = "";
    if (r.refs && r.refs.length) h += `<h3>Referencias citadas en este módulo</h3><ol class="refs">${r.refs.map((x) => `<li>${x}</li>`).join("")}</ol>`;
    h += `<h3>Organizaciones y documentos</h3><ul>${(r.links || []).map((k) => li(L[k])).join("")}</ul>`;
    h += `<h3>Videos en YouTube relacionados</h3><ul>${(r.videos || []).map((k) => li(V[k])).join("")}</ul>`;
    h += `<div class="box info"><strong class="t">Sobre los enlaces y videos</strong><p>Los enlaces se verificaron al preparar el curso (diciembre de 2026) a partir de resultados de búsqueda; los títulos y descripciones de los videos provienen de esas búsquedas y <strong>no se visionaron íntegramente</strong>. Su calidad y su origen (operadores civiles, material militar, canales de instrucción) son variables: usá el criterio profesional y priorizá siempre el manual de vuelo y el Manual de Operaciones. Si un enlace dejó de funcionar, buscá el título en el sitio de la organización.</p></div>`;
    return h;
  }
};
