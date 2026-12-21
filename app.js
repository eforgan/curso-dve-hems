(function () {
  const C = window.COURSE;
  C.finalize();
  const KEY = "dve_hems_v1";
  let S = JSON.parse(localStorage.getItem(KEY) || "{}");
  S.scores = S.scores || {}; S.viewed = S.viewed || {}; S.free = !!S.free; S.name = S.name || "";
  const save = () => localStorage.setItem(KEY, JSON.stringify(S));
  const $ = (s) => document.querySelector(s);
  const main = $("#main"), side = $("#sidebar");
  let view = { type: "home" };
  let examTimer = null;

  const passed = (id) => (S.scores[id] || 0) >= C.passMark;
  const unlocked = (i) => S.free || i === 0 || passed(C.modules[i - 1].id);
  const allPassed = () => C.modules.every((m) => passed(m.id));

  function renderSide() {
    let h = `<button class="nav-item ${view.type === "home" ? "active" : ""}" data-go="home">🏠 Inicio y programa</button>`;
    h += `<div class="nav-sep">Módulos</div>`;
    C.modules.forEach((m, i) => {
      const ok = passed(m.id), lk = !unlocked(i);
      const b = ok ? `<span class="badge ok">${Math.round(S.scores[m.id] * 100)}%</span>` : lk ? `<span class="badge">🔒</span>` : "";
      h += `<button class="nav-item ${lk ? "locked" : ""} ${view.type === "mod" && view.i === i ? "active" : ""}" data-mod="${i}">${b}${m.n}. ${m.title}<small>${m.hours} h</small></button>`;
    });
    h += `<div class="nav-sep">Evaluación final</div>`;
    h += `<button class="nav-item ${!S.free && !allPassed() ? "locked" : ""} ${view.type === "exam" ? "active" : ""}" data-go="exam">📝 Examen final (40 preguntas)${S.final ? `<span class="badge ok">${Math.round(S.final * 100)}%</span>` : ""}</button>`;
    h += `<button class="nav-item ${view.type === "cert" ? "active" : ""}" data-go="cert">🎓 Certificado</button>`;
    h += `<div class="nav-sep">Anexos</div>`;
    C.annexes.forEach((a, i) => (h += `<button class="nav-item ${view.type === "annex" && view.i === i ? "active" : ""}" data-annex="${i}">${a.title}</button>`));
    h += `<div class="nav-sep">Datos</div><button class="nav-item" data-go="reset">↺ Borrar mi progreso</button>`;
    side.innerHTML = h;
    const done = C.modules.filter((m) => passed(m.id)).length;
    $("#global-progress").textContent = `${done}/${C.modules.length} módulos aprobados`;
    $("#free-mode").checked = S.free;
  }

  function go(v) { view = v; side.classList.remove("open"); render(); window.scrollTo(0, 0); }

  function render() {
    clearInterval(examTimer);
    renderSide();
    if (view.type === "home") return home();
    if (view.type === "mod") return module_();
    if (view.type === "quiz") return quiz(C.modules[view.i].quiz, C.modules[view.i], false);
    if (view.type === "exam") return exam();
    if (view.type === "cert") return cert();
    if (view.type === "annex") return annex();
  }

  function home() {
    const tot = C.modules.reduce((a, m) => a + m.hours, 0);
    const nq = C.modules.reduce((a, m) => a + m.quiz.length, 0);
    main.innerHTML = `<h1>${C.title}</h1><p class="meta">${C.org} · Curso para pilotos HEMS · Español · Referencias: JST (Argentina), EASA/EHEST, FAA, NTSB, FSF, ICAO</p>
    <div class="kpi"><div><b>${C.modules.length}</b><span>módulos</span></div><div><b>${tot}</b><span>horas estimadas</span></div><div><b>${nq}</b><span>preguntas de módulo</span></div><div><b>80%</b><span>aprobación por módulo</span></div></div>
    <div class="card objectives"><h3 style="margin-top:0">Propósito</h3><p>Preparar al piloto aeroevacuador para <strong>anticipar, evitar y gestionar</strong> la pérdida de referencias visuales en todas sus formas: <em>brownout</em>, <em>whiteout</em>, polvo, nieve, agua, niebla, nubes bajas, precipitación, humo, noche con y sin NVG y entrada inadvertida en IMC (IIMC). El eje del curso es el <strong>Boletín de Seguridad Operacional “Helicópteros: entornos visuales degradados” (JST Argentina, 2026)</strong>, ampliado con material internacional y adaptado al contexto HEMS: aterrizajes en escena, zonas no preparadas, nocturno, misión sanitaria y presión operacional.</p></div>
    ${H.warn("Aviso importante", "<p>Este curso es material de estudio y entrenamiento complementario. <strong>No reemplaza</strong> el Manual de Vuelo (RFM/POH), el Manual de Operaciones del operador, las RAAC/ANAC ni la instrucción de un instructor habilitado. Las técnicas se presentan con carácter orientativo (igual que el boletín de la JST) y deben validarse contra las limitaciones y la performance de cada aeronave (BO 105, AW109E, etc.). Los valores normativos (mínimos meteorológicos, etc.) deben verificarse siempre contra el texto vigente.</p>")}
    <h2>Programa</h2><table><tr><th>#</th><th>Módulo</th><th>Horas</th><th>Estado</th></tr>${C.modules.map((m, i) => `<tr><td>${m.n}</td><td><a href="#" data-mod="${i}">${m.title}</a><br><small>${m.subtitle}</small></td><td>${m.hours}</td><td>${passed(m.id) ? "✅ " + Math.round(S.scores[m.id] * 100) + "%" : unlocked(i) ? "Disponible" : "🔒"}</td></tr>`).join("")}</table>
    <h2>Cómo usar el curso</h2><ul><li>Cada módulo termina con un cuestionario; con <strong>≥ 80 %</strong> se desbloquea el siguiente (activá “Modo libre” arriba para navegar sin bloqueo).</li><li>El examen final toma 40 preguntas al azar del banco completo, 60 minutos, aprobación 80 %.</li><li>Tu progreso se guarda solo en este navegador.</li><li>Los <strong>Anexos</strong> contienen tarjetas de briefing, callouts, checklists y bibliografía listos para imprimir.</li></ul>
    <div class="chap-nav"><button class="btn" data-mod="0">Comenzar Módulo 0 ➔</button></div>`;
  }

  function module_() {
    const m = C.modules[view.i];
    if (!unlocked(view.i)) { main.innerHTML = `<h1>🔒 Módulo bloqueado</h1><p>Aprobá el módulo anterior con ≥ 80 % o activá el modo libre.</p>`; return; }
    const c = view.c || 0;
    S.viewed[m.id + ":" + c] = 1; save();
    let h = `<p class="meta">Módulo ${m.n} · ${m.hours} h</p><h1>${m.title}</h1><p class="meta">${m.subtitle}</p>`;
    h += `<div class="chap-nav">${m.chapters.map((ch, j) => `<button class="btn ${j === c ? "" : "ghost"}" data-chap="${j}">${m.n}.${j + 1}</button>`).join("")}<button class="btn alt" data-quiz="1">Cuestionario</button></div>`;
    if (c === 0 && m.objectives) h += `<div class="card objectives"><strong>Al finalizar este módulo serás capaz de:</strong><ul>${m.objectives.map((o) => `<li>${o}</li>`).join("")}</ul></div>`;
    const ch = m.chapters[c];
    h += `<h2>${m.n}.${c + 1} ${ch.title}</h2>${ch.html}`;
    h += `<div class="chap-nav">${c > 0 ? `<button class="btn ghost" data-chap="${c - 1}">⬅ Anterior</button>` : ""}${c < m.chapters.length - 1 ? `<button class="btn" data-chap="${c + 1}">Siguiente ➔</button>` : `<button class="btn alt" data-quiz="1">Ir al cuestionario ➔</button>`}</div>`;
    main.innerHTML = h;
  }

  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

  function quizHTML(qs, prefix) {
    return qs.map((q, i) => `<div class="q" data-i="${i}"><p>${i + 1}. ${q.q}</p>${q.o.map((o, k) => `<label><input type="radio" name="${prefix}${i}" value="${k}"> ${o}</label>`).join("")}<div class="why" hidden>${q.why ? "💡 " + q.why : ""}</div></div>`).join("");
  }
  function grade(qs, prefix) {
    let ok = 0;
    qs.forEach((q, i) => {
      const el = main.querySelector(`.q[data-i="${i}"]`);
      const sel = main.querySelector(`input[name="${prefix}${i}"]:checked`);
      const right = sel && +sel.value === q.a;
      if (right) ok++;
      el.classList.add(right ? "right" : "wrong");
      el.querySelector(".why").hidden = false;
      el.querySelectorAll("label")[q.a].style.background = "#d9f2e2";
      el.querySelectorAll("input").forEach((x) => (x.disabled = true));
    });
    return ok / qs.length;
  }

  function quiz(qs0, m) {
    const qs = shuffleOptions(shuffle(qs0));
    main.innerHTML = `<p class="meta">Módulo ${m.n}</p><h1>Cuestionario — ${m.title}</h1><p class="meta">${qs.length} preguntas · aprobación 80 %</p>${quizHTML(qs, "q")}<div id="res"></div><div class="chap-nav"><button class="btn" id="submit">Corregir</button><button class="btn ghost" data-mod="${view.i}">⬅ Volver al módulo</button></div>`;
    $("#submit").onclick = () => {
      const sc = grade(qs, "q");
      S.scores[m.id] = Math.max(S.scores[m.id] || 0, sc); save();
      const ok = sc >= C.passMark;
      $("#res").innerHTML = `<div class="result ${ok ? "pass" : "fail"}">${ok ? "✅ Aprobado" : "❌ No aprobado"} — ${Math.round(sc * 100)}%</div>${ok && view.i < C.modules.length - 1 ? `<button class="btn alt" data-mod="${view.i + 1}">Siguiente módulo ➔</button>` : ""}${!ok ? `<button class="btn" data-quiz="1">Reintentar</button>` : ""}`;
      $("#submit").disabled = true; renderSide();
    };
  }
  // baraja el orden de opciones conservando la correcta
  function shuffleOptions(qs) {
    return qs.map((q) => { const idx = shuffle(q.o.map((_, i) => i)); return { ...q, o: idx.map((i) => q.o[i]), a: idx.indexOf(q.a) }; });
  }

  function exam() {
    if (!S.free && !allPassed()) { main.innerHTML = `<h1>🔒 Examen final</h1><p>Debés aprobar todos los módulos (≥ 80 %) para habilitarlo.</p>`; return; }
    const pool = C.modules.flatMap((m) => m.quiz);
    const qs = shuffleOptions(shuffle(pool).slice(0, 40));
    let left = 60 * 60;
    main.innerHTML = `<h1>Examen final</h1><p class="meta">40 preguntas · 60 min · aprobación 80 % · un intento por sesión</p><div class="timer" id="timer"></div>${quizHTML(qs, "e")}<div id="res"></div><div class="chap-nav"><button class="btn" id="submit">Entregar examen</button></div>`;
    const tick = () => { $("#timer").textContent = "⏱ " + String(Math.floor(left / 60)).padStart(2, "0") + ":" + String(left % 60).padStart(2, "0"); if (left-- <= 0) { clearInterval(examTimer); $("#submit").click(); } };
    tick(); examTimer = setInterval(tick, 1000);
    $("#submit").onclick = () => {
      clearInterval(examTimer);
      const sc = grade(qs, "e");
      if (sc >= C.passMark) { S.final = Math.max(S.final || 0, sc); S.finalDate = new Date().toLocaleDateString("es-AR"); save(); }
      $("#res").innerHTML = `<div class="result ${sc >= C.passMark ? "pass" : "fail"}">${sc >= C.passMark ? "✅ Examen aprobado" : "❌ No aprobado"} — ${Math.round(sc * 100)}%</div>${sc >= C.passMark ? `<button class="btn alt" data-go="cert">Ver certificado ➔</button>` : ""}`;
      $("#submit").disabled = true; renderSide();
    };
  }

  function cert() {
    if (!S.final) { main.innerHTML = `<h1>🎓 Certificado</h1><p>Aprobá el examen final para generar tu certificado de finalización.</p>`; return; }
    main.innerHTML = `<div class="noprint"><label>Nombre completo: <input class="txt" id="nm" value="${S.name}" placeholder="Cap. Nombre Apellido"></label></div>
    <div class="cert"><p>${C.org}</p><h1>Certificado de finalización</h1><p>Se certifica que</p><h2 id="cn" style="border:0">${S.name || "________________"}</h2><p>completó el curso <strong>${C.title}</strong><br>(fase teórica online) con una calificación final de <strong>${Math.round(S.final * 100)}%</strong>.</p><p>${S.finalDate || ""}</p><p class="meta">Certificado de finalización de estudio complementario. No constituye habilitación ni reemplaza el adiestramiento práctico (simulador/vuelo) exigido por el operador y la autoridad aeronáutica.</p></div>
    <button class="btn noprint" onclick="window.print()">🖨 Imprimir / guardar PDF</button>`;
    $("#nm").oninput = (e) => { S.name = e.target.value; save(); $("#cn").textContent = S.name || "________________"; };
  }

  function annex() { const a = C.annexes[view.i]; main.innerHTML = `<h1>${a.title}</h1>${a.html}<div class="chap-nav noprint"><button class="btn" onclick="window.print()">🖨 Imprimir</button></div>`; }

  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-mod],[data-go],[data-chap],[data-quiz],[data-annex]");
    if (!t) return;
    e.preventDefault();
    if (t.dataset.mod !== undefined) { const i = +t.dataset.mod; if (!unlocked(i)) return; go({ type: "mod", i, c: 0 }); }
    else if (t.dataset.chap !== undefined) go({ type: "mod", i: view.i, c: +t.dataset.chap });
    else if (t.dataset.quiz !== undefined) go({ type: "quiz", i: view.i });
    else if (t.dataset.annex !== undefined) go({ type: "annex", i: +t.dataset.annex });
    else if (t.dataset.go === "reset") { if (confirm("¿Borrar todo el progreso de este navegador?")) { S = { scores: {}, viewed: {}, free: false, name: "" }; save(); go({ type: "home" }); } }
    else go({ type: t.dataset.go });
  });
  $("#free-mode").onchange = (e) => { S.free = e.target.checked; save(); render(); };
  $("#btn-menu").onclick = () => side.classList.toggle("open");
  render();
})();
