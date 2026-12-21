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
  const EX = C.exams || {};
  const FINAL_N = 30, FINAL_MIN = 45, MOD_N = 5;
  const modExam = (m) => (EX[m.id] && EX[m.id].exam) || m.quiz.slice(0, MOD_N);
  const practicePool = (m) => { const u = new Set((EX[m.id] && EX[m.id].used) || []); return m.quiz.filter((_, i) => !u.has(i)); };
  const finalPool = () => C.modules.flatMap((m) => (EX[m.id] && EX[m.id].final) || []);
  // imagen de referencia por módulo (banner)
  const IMG = { heliport: "Aproximación a un helipuerto elevado", rescate: "Rescate con grúa en montaña", nvg: "Vuelo nocturno con NVG", simulador: "Entrenamiento en simulador con visores" };
  // destinatarios: aclaración que se repite en portada, módulo 0, exámenes y certificado
  const AUD_TXT = "Curso dirigido a los pilotos de Modena Air Service, tanto de HEMS (sanitario) como de Offshore (plataformas, Base Magallanes).";
  const modImg = (n) => ([0, 3, 4, 5, 6, 11, 13].includes(n) ? (n % 2 ? "rescate" : "heliport") : [1, 9, 10].includes(n) ? "nvg" : "simulador");

  function renderSide() {
    let h = `<div class="side-logo"><img src="img/logo_modena_air_service.jpg" alt="Modena Air Service"></div>`;
    h += `<button class="nav-item ${view.type === "home" ? "active" : ""}" data-go="home">🏠 Inicio y programa</button>`;
    h += `<div class="nav-sep">Módulos</div>`;
    C.modules.forEach((m, i) => {
      const ok = passed(m.id), lk = !unlocked(i);
      const b = ok ? `<span class="badge ok">${Math.round(S.scores[m.id] * 100)}%</span>` : lk ? `<span class="badge">🔒</span>` : "";
      h += `<button class="nav-item ${lk ? "locked" : ""} ${view.type === "mod" && view.i === i ? "active" : ""}" data-mod="${i}">${b}${m.n}. ${m.title}<small>${m.hours} h</small></button>`;
    });
    h += `<div class="nav-sep">Evaluación final</div>`;
    h += `<button class="nav-item ${!S.free && !allPassed() ? "locked" : ""} ${view.type === "exam" ? "active" : ""}" data-go="exam">📝 Examen final (${FINAL_N} preguntas)${S.final ? `<span class="badge ok">${Math.round(S.final * 100)}%</span>` : ""}</button>`;
    h += `<button class="nav-item ${view.type === "cert" ? "active" : ""}" data-go="cert">🎓 Certificado</button>`;
    h += `<div class="nav-sep">Anexos</div>`;
    C.annexes.forEach((a, i) => (h += `<button class="nav-item ${view.type === "annex" && view.i === i ? "active" : ""}" data-annex="${i}">${a.title}</button>`));
    h += `<div class="nav-sep">Datos</div><button class="nav-item" data-go="reset">↺ Borrar mi progreso</button>`;
    h += `<div class="side-foot">Desarrollo <a href="https://github.com/eforgan" target="_blank" rel="noopener">@eforgan</a></div>`;
    side.innerHTML = h;
    const done = C.modules.filter((m) => passed(m.id)).length;
    $("#global-progress").innerHTML = `${done}/${C.modules.length}<span class="gp-l"> módulos aprobados</span>`; $("#global-progress").title = `${done} de ${C.modules.length} módulos aprobados`;
    $("#free-mode").checked = S.free;
  }

  function go(v) { view = v; side.classList.remove("open"); render(); window.scrollTo(0, 0); }

  function render() {
    clearInterval(examTimer);
    renderSide();
    if (view.type === "home") return home();
    if (view.type === "mod") return module_();
    if (view.type === "quiz") return quiz(modExam(C.modules[view.i]), C.modules[view.i]);
    if (view.type === "practice") return practice(C.modules[view.i]);
    if (view.type === "exam") return exam();
    if (view.type === "cert") return cert();
    if (view.type === "annex") return annex();
  }

  function home() {
    const tot = C.modules.reduce((a, m) => a + m.hours, 0);
    const ISSUES = "https://github.com/eforgan/curso-dve-hems/issues/new";
  const MAIL = "eforgan@gruppomodena.com";
  const MAILTO = `<a href="mailto:${MAIL}?subject=${encodeURIComponent("Curso DVE: observación / sugerencia")}">${MAIL}</a>`;
    main.innerHTML = `<section class="hero" style="background-image:linear-gradient(100deg,rgba(0,32,90,.92) 0%,rgba(0,48,135,.78) 45%,rgba(0,48,135,.25) 100%),url(img/heliport.jpg)">
      <div class="hero-logo"><img src="img/logo_modena_air_service.jpg" alt="Modena Air Service"></div>
      <p class="hero-kicker">Curso para pilotos de Modena Air Service · HEMS y Offshore</p>
      <h1>${C.title}</h1>
      <p class="hero-sub">Brownout, whiteout, niebla, nubes bajas, noche con y sin NVG y entrada inadvertida en IMC: cómo anticipar, evitar y gestionar la pérdida de referencias visuales.</p>
      <p class="hero-aud">✈️ ${AUD_TXT}</p>
      <div class="hero-cta"><button class="btn alt" data-mod="0">Comenzar el curso ➔</button><a class="btn ghost light" href="#programa">Ver el programa</a></div>
    </section>
    <div class="kpi"><div><b>${C.modules.length}</b><span>módulos</span></div><div><b>${tot} h</b><span>de estudio estimadas</span></div><div><b>${MOD_N}</b><span>preguntas por examen de módulo</span></div><div><b>${FINAL_N}</b><span>preguntas en el examen final</span></div><div><b>80 %</b><span>para aprobar cada examen</span></div></div>

    <h2>Fundamentos</h2>
    <div class="split"><div>
      <p>La pérdida de referencias visuales cerca del suelo es una de las causas más repetidas de accidentes de helicópteros. En la operación sanitaria (HEMS) el riesgo se multiplica: se aterriza en sitios no preparados, de día y de noche, con suelo suelto, nieve o agua, y siempre con la presión de un paciente que espera. En la operación <strong>Offshore</strong> el desafío cambia de forma pero no de fondo: vuelo sobre el mar con horizonte pobre, bruma y nubes bajas, cubiertas pequeñas que se mueven y aproximaciones nocturnas o con visibilidad reducida.</p>
      <p>El eje del curso es el <strong>Boletín de Seguridad Operacional «Helicópteros: entornos visuales degradados» de la JST (Argentina, 2026)</strong>, que analiza accidentes argentinos como el LQ-FKA y propone técnicas de aterrizaje y despegue, coordinación de cabina y entrenamiento. El curso lo amplía con material de EASA/EHEST, FAA, NTSB, la Flight Safety Foundation (BARS) y la OACI, y lo adapta a la flota y a las bases de Modena, incluida la operación a plataformas desde la Base Magallanes.</p>
      <p>La idea central es simple: <strong>no existe emergencia médica que justifique crear una segunda emergencia aeronáutica</strong>. Por eso el curso prioriza evitar el DVE, después mitigarlo y, como última barrera, saber recuperarse.</p>
    </div><figure class="pic"><img src="img/rescate.jpg" alt="Helicóptero sanitario en un rescate con grúa en montaña" loading="lazy"><figcaption>Imagen ilustrativa: rescate con grúa en montaña.</figcaption></figure></div>

    <h2>Objetivos</h2>
    <div class="card objectives"><p style="margin-top:0"><strong>Objetivo general:</strong> que cada piloto de la empresa, de HEMS o de Offshore, sea capaz de <strong>anticipar, evitar y gestionar</strong> la pérdida de referencias visuales en todas sus formas, con decisiones tempranas, técnicas adecuadas y una cabina coordinada.</p>
    <strong>Al finalizar el curso vas a poder:</strong><ul>
      <li>Explicar qué es un entorno visual degradado, cómo se forma y por qué la experiencia no alcanza como protección.</li>
      <li>Reconocer las ilusiones y la desorientación espacial y confiar en los instrumentos cuando el cuerpo engaña.</li>
      <li>Evaluar el sitio de aterrizaje y la meteorología, y decidir a tiempo si se va, se mitiga o se cambia de plan.</li>
      <li>Aplicar las técnicas de aterrizaje y despegue en DVE que recomienda el boletín de la JST, dentro de las limitaciones del RFM.</li>
      <li>Coordinar la cabina con callouts, reparto de tareas y autoridad para abortar.</li>
      <li>Evitar la entrada inadvertida en IMC y, si ocurre, ejecutar la recuperación por instrumentos.</li>
      <li>Relacionar los controles BARS y la normativa ANAC con la operación diaria de Modena, en HEMS y en Offshore.</li>
    </ul>
    <p style="margin-bottom:0"><strong>Un objetivo compartido:</strong> que el curso mejore con la experiencia de todos. Cualquier observación, sugerencia o experiencia a compartir, remitila a ${MAILTO}.</p></div>

    <h2>A quién va dirigido</h2>
    <div class="box key"><strong class="t">El curso es para los pilotos de la empresa</strong><p style="margin:0">Está dirigido a los <strong>pilotos de Modena Air Service, tanto de HEMS como de Offshore</strong>, comandantes y copilotos. Los exámenes de módulo, el examen final y el certificado corresponden a ese público.</p></div>
    <div class="aud main-aud">
      <div><b>🚑 Pilotos HEMS</b><span>Comandantes y copilotos de BO 105 y AW109E en las bases sanitarias: sitios no preparados, brownout, whiteout, noche con y sin NVG.</span></div>
      <div><b>🌊 Pilotos Offshore</b><span>Comandantes y copilotos de AW109 de la Base Magallanes que vuelan a las plataformas: horizonte sobre el mar, bruma, cubiertas pequeñas y aproximaciones con poca visibilidad.</span></div>
    </div>
    <p class="meta">También puede servir como material de consulta, sin ser su público principal, para:</p>
    <div class="aud">
      <div><b>🎓 Instructores y examinadores</b><span>Para planificar el entrenamiento, el simulador y los chequeos.</span></div>
      <div><b>🔧 Mecánicos y tripulantes técnicos</b><span>Que vigilan el terreno y apoyan la maniobra cuando los pilotos pierden la visual.</span></div>
      <div><b>🩺 Médicos y enfermeros de a bordo</b><span>Cabina estéril, presión de misión y decisión de no volar.</span></div>
      <div><b>📡 Control operacional y seguridad</b><span>Despacho, SMS, auditores BARS y personal de tierra de yacimientos, plataformas y helipuertos.</span></div>
    </div>
    <p class="meta">No hace falta una formación previa específica. Para los pilotos se presupone la licencia y la habilitación de tipo vigentes.</p>

    <div class="gallery">
      <figure><img src="img/nvg.jpg" alt="Cabina de helicóptero con imagen de visores nocturnos" loading="lazy"><figcaption>Vuelo nocturno con NVG</figcaption></figure>
      <figure><img src="img/simulador.jpg" alt="Pilotos entrenando con visores de realidad virtual" loading="lazy"><figcaption>Entrenamiento en simulador</figcaption></figure>
      <figure><img src="img/heliport.jpg" alt="Helicóptero sanitario aproximando a un helipuerto elevado" loading="lazy"><figcaption>Helipuerto elevado</figcaption></figure>
    </div>
    <p class="meta">Imágenes ilustrativas de referencia.</p>

    <h2>Un curso que mejora con el aporte de todos</h2>
    <div class="card collab"><p style="margin-top:0">Este curso no está terminado: crece con la experiencia de quienes vuelan todos los días. Si encontrás un error, un dato desactualizado o una explicación poco clara, o si tenés un caso, una foto, una técnica o una pregunta de examen que sume, compartilo.</p>
    <p class="mail-cta">✉️ Cualquier observación, sugerencia o experiencia a compartir, remitila a ${MAILTO}</p>
    <ul><li><strong>En la operación:</strong> comentalo con tu instructor o con el jefe de instrucción, o cargalo como reporte en el SMS.</li>
    <li><strong>En línea:</strong> también podés dejarla en el <a href="${ISSUES}" target="_blank" rel="noopener">espacio de sugerencias del curso en GitHub</a>.</li>
    <li><strong>Casos propios:</strong> los cuasi accidentes y las lecciones de nuestras bases son el mejor material. Se publican sin nombres y con cultura justa.</li></ul>
    <p style="margin-bottom:0">Cada aporte se revisa y, si corresponde, se incorpora en la siguiente versión del curso y del banco de preguntas.</p></div>

    ${H.warn("Aviso importante", "<p>Este curso es material de estudio y entrenamiento complementario. <strong>No reemplaza</strong> el Manual de Vuelo (RFM/POH), el Manual de Operaciones del operador, las RAAC/ANAC ni la instrucción de un instructor habilitado. Las técnicas se presentan con carácter orientativo (igual que el boletín de la JST) y deben validarse contra las limitaciones y la performance de cada aeronave (BO 105, AW109E, etc.). Los valores normativos (mínimos meteorológicos, etc.) deben verificarse siempre contra el texto vigente.</p>")}
    <h2 id="programa">Programa</h2><div class="tbl"><table><tr><th>#</th><th>Módulo</th><th>Horas</th><th>Estado</th></tr>${C.modules.map((m, i) => `<tr><td>${m.n}</td><td><a href="#" data-mod="${i}">${m.title}</a><br><small>${m.subtitle}</small></td><td>${m.hours}</td><td>${passed(m.id) ? "✅ " + Math.round(S.scores[m.id] * 100) + "%" : unlocked(i) ? "Disponible" : "🔒"}</td></tr>`).join("")}</table></div>
    <h2>Cómo usar el curso</h2><ul><li>Cada módulo termina con un <strong>examen de ${MOD_N} preguntas</strong> de opción múltiple; con <strong>≥ 80 %</strong> (4 de 5) se desbloquea el siguiente. Activá “Modo libre” arriba para navegar sin bloqueo.</li><li>Además, cada módulo tiene una <strong>práctica opcional</strong> con más preguntas, que no cuenta para la nota.</li><li>El <strong>examen final</strong> tiene ${FINAL_N} preguntas que no aparecen en los exámenes de módulo ni en las prácticas, ${FINAL_MIN} minutos y aprobación del 80 %.</li><li>El orden de las preguntas y de las opciones cambia en cada intento.</li><li>Tu progreso se guarda solo en este navegador.</li><li>Los <strong>Anexos</strong> contienen tarjetas de briefing, callouts, checklists y bibliografía listos para imprimir.</li></ul>
    <div class="chap-nav"><button class="btn" data-mod="0">Comenzar Módulo 0 ➔</button></div>`;
  }

  function module_() {
    const m = C.modules[view.i];
    if (!unlocked(view.i)) { main.innerHTML = `<h1>🔒 Módulo bloqueado</h1><p>Aprobá el examen del módulo anterior con ≥ 80 % o activá el modo libre.</p>`; return; }
    const c = view.c || 0;
    S.viewed[m.id + ":" + c] = 1; save();
    const im = modImg(m.n);
    let h = c === 0
      ? `<div class="mod-banner" style="background-image:linear-gradient(90deg,rgba(0,26,77,.88),rgba(0,26,77,.35)),url(img/${im}.jpg)"><p class="meta">Módulo ${m.n} · ${m.hours} h</p><h1>${m.title}</h1><p>${m.subtitle}</p><span class="cap">Imagen ilustrativa: ${IMG[im]}</span></div>`
      : `<p class="meta">Módulo ${m.n} · ${m.hours} h</p><h1>${m.title}</h1><p class="meta">${m.subtitle}</p>`;
    h += `<div class="chap-nav">${m.chapters.map((ch, j) => `<button class="btn sm ${j === c ? "" : "ghost"}" data-chap="${j}">${m.n}.${j + 1}</button>`).join("")}<button class="btn sm alt" data-quiz="1">📝 Examen (${MOD_N})</button>${practicePool(m).length ? `<button class="btn sm ghost" data-practice="1">Práctica</button>` : ""}</div>`;
    if (c === 0 && m.n === 0) h += `<div class="box key"><strong class="t">Destinatarios</strong><p style="margin:0">${AUD_TXT} Cada módulo incluye contenidos comunes a ambas operaciones y capítulos específicos de Offshore.</p></div>`;
    if (c === 0 && m.objectives) h += `<div class="card objectives"><strong>Al finalizar este módulo serás capaz de:</strong><ul>${m.objectives.map((o) => `<li>${o}</li>`).join("")}</ul></div>`;
    const ch = m.chapters[c];
    h += `<h2>${m.n}.${c + 1} ${ch.title}</h2><div class="content">${ch.html}</div>`;
    h += `<div class="chap-nav">${c > 0 ? `<button class="btn ghost" data-chap="${c - 1}">⬅ Anterior</button>` : ""}${c < m.chapters.length - 1 ? `<button class="btn" data-chap="${c + 1}">Siguiente ➔</button>` : `<button class="btn alt" data-quiz="1">Ir al examen del módulo ➔</button>${practicePool(m).length ? `<button class="btn ghost" data-practice="1">Práctica opcional</button>` : ""}`}</div>`;
    main.innerHTML = h;
    // tablas anchas: desplazamiento horizontal en pantallas chicas
    wrapTables();
  }

  // tablas anchas: desplazamiento horizontal en pantallas chicas
  function wrapTables() { main.querySelectorAll("table").forEach((t) => { if (t.parentElement.classList.contains("tbl")) return; const w = document.createElement("div"); w.className = "tbl"; t.replaceWith(w); w.appendChild(t); });
    // diagramas anchos: en celular se ven a tamaño legible con desplazamiento horizontal
    main.querySelectorAll("svg.fig").forEach((g) => { if (g.parentElement.classList.contains("figscroll")) return; const vb = (g.getAttribute("viewBox") || "").split(/[ ,]+/).map(Number); if (!(vb[2] / vb[3] > 1.5)) return; g.classList.add("wide"); const w = document.createElement("div"); w.className = "figscroll"; g.replaceWith(w); w.appendChild(g); });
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
    const need = Math.ceil(qs.length * C.passMark);
    main.innerHTML = `<p class="meta">Módulo ${m.n} · ${m.title}</p><h1>Examen del módulo</h1><p class="meta">${qs.length} preguntas de opción múltiple · aprobación 80 % (${need} de ${qs.length})</p>${quizHTML(qs, "q")}<div id="res"></div><div class="chap-nav"><button class="btn" id="submit">Corregir</button><button class="btn ghost" data-mod="${view.i}">⬅ Volver al módulo</button></div>`;
    $("#submit").onclick = () => {
      const sc = grade(qs, "q");
      S.scores[m.id] = Math.max(S.scores[m.id] || 0, sc); save();
      const ok = sc >= C.passMark;
      $("#res").innerHTML = `<div class="result ${ok ? "pass" : "fail"}">${ok ? "✅ Aprobado" : "❌ No aprobado"} — ${Math.round(sc * qs.length)} de ${qs.length} (${Math.round(sc * 100)} %)</div><div class="chap-nav">${ok && view.i < C.modules.length - 1 ? `<button class="btn alt" data-mod="${view.i + 1}">Siguiente módulo ➔</button>` : ""}${ok && view.i === C.modules.length - 1 ? `<button class="btn alt" data-go="exam">Ir al examen final ➔</button>` : ""}${!ok ? `<button class="btn" data-quiz="1">Reintentar</button>` : ""}${practicePool(m).length ? `<button class="btn ghost" data-practice="1">Práctica opcional</button>` : ""}</div>`;
      $("#submit").disabled = true; renderSide();
    };
  }
  // práctica opcional: no suma nota, usa preguntas que no están en los exámenes
  function practice(m) {
    const pool = practicePool(m);
    const qs = shuffleOptions(shuffle(pool).slice(0, 10));
    main.innerHTML = `<p class="meta">Módulo ${m.n} · ${m.title}</p><h1>Práctica opcional</h1><p class="meta">${qs.length} preguntas al azar de un banco de ${pool.length} · no cuenta para la nota · las preguntas de los exámenes no aparecen aquí</p>${quizHTML(qs, "p")}<div id="res"></div><div class="chap-nav"><button class="btn" id="submit">Corregir</button><button class="btn ghost" data-practice="1">Otra tanda</button><button class="btn ghost" data-mod="${view.i}">⬅ Volver al módulo</button></div>`;
    $("#submit").onclick = () => { const sc = grade(qs, "p"); $("#res").innerHTML = `<div class="result ${sc >= C.passMark ? "pass" : "fail"}">Práctica: ${Math.round(sc * qs.length)} de ${qs.length} correctas</div>`; $("#submit").disabled = true; };
  }
  // baraja el orden de opciones conservando la correcta
  function shuffleOptions(qs) {
    return qs.map((q) => { const idx = shuffle(q.o.map((_, i) => i)); return { ...q, o: idx.map((i) => q.o[i]), a: idx.indexOf(q.a) }; });
  }

  function exam() {
    if (!S.free && !allPassed()) { main.innerHTML = `<h1>🔒 Examen final</h1><p>Debés aprobar todos los módulos (≥ 80 %) para habilitarlo.</p>`; return; }
    const pool = finalPool();
    const qs = shuffleOptions(shuffle(pool).slice(0, FINAL_N));
    let left = FINAL_MIN * 60;
    main.innerHTML = `<h1>Examen final</h1><p class="meta">${qs.length} preguntas de todos los módulos, distintas de las de los exámenes de módulo · ${FINAL_MIN} min · aprobación 80 %</p><p class="meta">Para pilotos de Modena Air Service, HEMS y Offshore.</p><div class="timer" id="timer"></div>${quizHTML(qs, "e")}<div id="res"></div><div class="chap-nav"><button class="btn" id="submit">Entregar examen</button></div>`;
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
    <div class="cert"><p>${C.org}</p><h1>Certificado de finalización</h1><p>Se certifica que</p><h2 id="cn" style="border:0">${S.name || "________________"}</h2><p>completó el curso <strong>${C.title}</strong><br>para pilotos de HEMS y Offshore de Modena Air Service (fase teórica online) con una calificación final de <strong>${Math.round(S.final * 100)}%</strong>.</p><p>${S.finalDate || ""}</p><p class="meta">Certificado de finalización de estudio complementario. No constituye habilitación ni reemplaza el adiestramiento práctico (simulador/vuelo) exigido por el operador y la autoridad aeronáutica.</p></div>
    <button class="btn noprint" onclick="window.print()">🖨 Imprimir / guardar PDF</button>`;
    $("#nm").oninput = (e) => { S.name = e.target.value; save(); $("#cn").textContent = S.name || "________________"; };
  }

  function annex() { const a = C.annexes[view.i]; main.innerHTML = `<h1>${a.title}</h1>${a.html}<div class="chap-nav noprint"><button class="btn" onclick="window.print()">🖨 Imprimir</button></div>`; wrapTables(); }

  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-mod],[data-go],[data-chap],[data-quiz],[data-practice],[data-annex]");
    if (!t) return;
    e.preventDefault();
    if (t.dataset.mod !== undefined) { const i = +t.dataset.mod; if (!unlocked(i)) return; go({ type: "mod", i, c: 0 }); }
    else if (t.dataset.chap !== undefined) go({ type: "mod", i: view.i, c: +t.dataset.chap });
    else if (t.dataset.quiz !== undefined) go({ type: "quiz", i: view.i });
    else if (t.dataset.practice !== undefined) go({ type: "practice", i: view.i });
    else if (t.dataset.annex !== undefined) go({ type: "annex", i: +t.dataset.annex });
    else if (t.dataset.go === "reset") { if (confirm("¿Borrar todo el progreso de este navegador?")) { S = { scores: {}, viewed: {}, free: false, name: "" }; save(); go({ type: "home" }); } }
    else go({ type: t.dataset.go });
  });
  $("#free-mode").onchange = (e) => { S.free = e.target.checked; save(); render(); };
  $("#btn-menu").onclick = () => side.classList.toggle("open");
  render();
})();
