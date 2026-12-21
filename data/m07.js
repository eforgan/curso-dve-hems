COURSE.add({
  id: "m07", n: 7, hours: 7,
  title: "Coordinación de cabina y CRM en DVE",
  subtitle: "Roles, callouts, transferencia de mandos y comunicación con el equipo sanitario y tierra",
  objectives: [
    "Asignar roles de cabina según el boletín JST adaptados a la tripulación HEMS (piloto, copiloto, ATO, médico)",
    "Aplicar callouts estandarizados en cada fase de la aproximación y el despegue",
    "Ejecutar una transferencia de mandos limpia y sin ambigüedad",
    "Gestionar la autoridad y el gradiente de cabina: cualquier miembro puede decir ABORTO"
  ],
  chapters: [
    {
      title: "Roles según el boletín y su adaptación HEMS",
      html: `
<p>Para el boletín (§5.1), antes de toda operación con riesgo de DVE es fundamental una <strong>evaluación integral del entorno</strong>, identificar la posibilidad de pérdida de referencias y <strong>definir roles específicos</strong>, contemplando también los <strong>procedimientos de transición de vuelo visual a vuelo por instrumentos</strong>.</p>
<table>
<tr><th>Rol JST</th><th>Función según el boletín</th><th>Adaptación en Modena HEMS</th></tr>
<tr><td><strong>Piloto al mando</strong></td><td>Responsable de la operación; debe poder ingresar a un DVE y operar con visual o, si es necesario, instrumental</td><td>Piloto aeroevacuador: decide técnica, aborto y quién vuela</td></tr>
<tr><td><strong>Copiloto</strong></td><td>Asiste en gestión del vuelo y sistemas; debe poder <strong>asumir el control</strong> si el piloto pierde referencia o lo solicita</td><td>Si hay segundo piloto: pilot monitoring con instrumentos listos. Si hay piloto único: ver siguientes</td></tr>
<tr><td><strong>Mecánico</strong></td><td>Cabina trasera, campo visual complementario; ante pérdida de referencias puede desplazarse al centro y, si es necesario, <strong>abrir las puertas laterales</strong> para observar el terreno; el flujo del rotor despeja partículas del centro hacia los extremos; informa <strong>altura y posición relativa</strong></td><td><strong>ATO (Asistente Técnico Operativo)</strong> o tripulante técnico: asume la vigilancia externa y las llamadas de altura, <em>si está capacitado, entrenado y el procedimiento lo autoriza</em></td></tr>
<tr><td>(no contemplado)</td><td>—</td><td><strong>Médico</strong>: vigila al paciente; no debe distraer al piloto en fase crítica; mantiene silencio estéril</td></tr>
</table>
${H.warn("Abrir puertas en vuelo", "<p>La técnica de abrir puertas laterales descripta por el boletín es una práctica de tripulaciones con mecánico. En HEMS puede implicar riesgos adicionales (despresurización no aplica, pero sí ruido, flujo de aire, objetos sueltos, equipo médico y paciente). Solo si el manual de operaciones y el entrenamiento lo respaldan. De lo contrario, el ATO vigila a través de ventanas y puerta cerrada.</p>")}
<h3>Piloto único en HEMS</h3>
<ul>
<li>Delegar al <strong>piloto automático</strong> la estabilidad y al <strong>ATO</strong> las llamadas externas.</li>
<li>El piloto <strong>mira instrumentos</strong> desde el último tramo de la aproximación: la visual externa se convierte en “información adicional”.</li>
<li>Procedimiento del ATO si el piloto se incapacita/desorienta: <em>alertar, mantener la calma y aplicar el procedimiento de asistencia a cabina de la empresa</em> (sólo si fue entrenado).</li>
</ul>`
    },
    {
      title: "Briefing y callouts",
      html: `
<h3>Brief de DVE (60 segundos antes de ingresar a la aproximación final)</h3>
${H.call("1. SITIO:     tipo de suelo, pendiente, obstáculos, referencia de toque.\n2. TÉCNICA:   corrida / alta y toque / estacionario alto.\n3. PARÁMETROS: velocidad ___ kt, régimen ___ ft/min, altura de decisión ___ ft.\n4. FASES:     visual hasta ___ ft; instrumentos desde ___ ft.\n5. ROLES:     PF vuela instrumentos; ATO canta altura y deriva; PM monitorea.\n6. ABORTO:    \"ARRIBA, ARRIBA\" = potencia, nivelar, ascender por instrumentos.\n7. SALIDA:    rumbo ___ , altura mínima ___ , viento ___.")}
<h3>Callouts estándar (propuesta)</h3>
<table>
<tr><th>Fase</th><th>Quién</th><th>Llamada</th></tr>
<tr><td>Final</td><td>Piloto</td><td>“Final. Técnica alta y toque. Referencia: poste azul.”</td></tr>
<tr><td>200 ft</td><td>ATO / PM</td><td>“Doscientos, descenso 350, sin deriva.”</td></tr>
<tr><td>100 ft</td><td>ATO / PM</td><td>“Cien, polvo en el suelo, referencia visible.”</td></tr>
<tr><td>50 ft</td><td>ATO / PM</td><td>“Cincuenta, nube adelante.”</td></tr>
<tr><td>Inicio de nube</td><td>Cualquiera</td><td>“<strong>PERDIDA VISUAL, INSTRUMENTOS</strong>.”</td></tr>
<tr><td>Pérdida de control</td><td>Cualquiera</td><td>“<strong>ARRIBA, ARRIBA, POTENCIA</strong>.”</td></tr>
<tr><td>Contacto</td><td>ATO</td><td>“Toque.” / “Tren asentado.”</td></tr>
</table>
<p>Principios:</p>
<ul>
<li><strong>Frases cortas, estandarizadas y con unidades</strong> (pies, nudos).</li>
<li>Un solo hablante por vez durante la maniobra; el médico, silencio absoluto.</li>
<li><strong>Reconocer</strong> las llamadas (“visto”) para cerrar el lazo.</li>
<li>Evitar términos ambiguos (“ahí”, “más o menos”).</li>
</ul>`
    },
    {
      title: "Transferencia de mandos y autoridad en cabina",
      html: `
<h3>Fraseología de transferencia</h3>
${H.call("Quien cede:   \"Tenés los mandos.\"\nQuien recibe: \"Tengo los mandos.\"\nQuien cede:   \"Tenés los mandos\" — confirma con la mano y suelta.\nCualquiera:   \"Yo tengo los mandos\" para toma urgente.")}
<ul>
<li>Nunca soltar sin confirmación verbal ni tomar sin que se escuche.</li>
<li>El copiloto debe poder asumir los mandos <strong>“si el piloto pierde la referencia del suelo o lo solicita”</strong> (boletín).</li>
<li>Establecer <strong>criterios de toma automática</strong>: si la deriva excede X kt o la altura baja de Y sin llamada, el PM toma.</li>
</ul>
<h3>Gradiente de autoridad</h3>
<p>El CRM funciona cuando todos pueden decir “no”. Para esto:</p>
<ul>
<li>Declarar al inicio de turno: “<em>Cualquiera puede decir ABORTO y la respuesta es siempre ‘Abortando’</em>”.</li>
<li>Después del vuelo, <strong>debriefing sin culpa</strong>: ¿qué vio cada uno?, ¿qué se dijo?, ¿qué se hizo?</li>
<li>El piloto debe agradecer, no reprochar, una llamada de cabina.</li>
<li>El operador debe respaldar a quien aborta por seguridad.</li>
</ul>
<h3>Comunicación con tierra (lección LQ-FKA)</h3>
<ul>
<li>El señalero de LQ-FKA era un mecánico de la dotación con <strong>capacitación limitada</strong>; la comunicación radial sobre el terreno fue <strong>insuficiente</strong>.</li>
<li>Usar frecuencias y fraseología estandarizadas con bomberos/policía/SAME.</li>
<li>Pedir a tierra <strong>cuatro datos</strong> antes de aproximar: <strong>suelo, pendiente, obstáculos, personas</strong>.</li>
</ul>
${H.key("Caso para debatir", "<p>Una tripulación HEMS vuela a un campo de fútbol de tierra, de noche. Piloto único, ATO y médico. Tierra informa “el campo está bien”. ¿Qué dos preguntas adicionales hace el ATO por radio? ¿Qué acuerda el piloto con el ATO sobre altura y deriva? ¿Quién decide el aborto?</p>")}`
    }
  ],
  quiz: [
    { q: "Según el boletín, el copiloto debe poder:", o: ["Operar la radio y la navegación mientras el piloto vuela la maniobra", "Leer la lista de chequeo en voz alta mientras el piloto aterriza", "Coordinar por radio con el señalero las correcciones durante el toque", "Asumir el control si el piloto pierde la referencia del suelo o lo solicita"], a: 3, why: "El copiloto es una barrera: si el piloto pierde la referencia o lo pide, debe poder tomar el control." },
    { q: "El mecánico, según el boletín, puede ante la pérdida de visual de los pilotos:", o: ["Desplazarse al centro y, si es necesario, abrir las puertas laterales para observar el terreno", "Indicar al piloto que aborte en cualquier caso, aunque haya obstáculos", "Comunicarse por radio con el señalero y transmitir sus indicaciones", "Mantenerse sentado y en silencio para no distraer a los pilotos"], a: 0, why: "Desde el centro o por las puertas, el mecánico puede ver el terreno que los pilotos ya no ven y guiarlos." },
    { q: "En la adaptación HEMS, ¿quién mantiene el silencio estéril durante la fase crítica?", o: ["El copiloto, para que el piloto hable con tierra", "El piloto, para que el ATO coordine con el médico", "Solo el personal en tierra", "El médico, para no distraer al piloto"], a: 3, why: "En las fases críticas solo se habla de la operación; el médico se abstiene de conversación clínica salvo una emergencia." },
    { q: "Una buena práctica de callouts es:", o: ["Descripciones detalladas de lo que se ve afuera", "Frases cortas, estandarizadas y con unidades", "Frases libres para que cada uno use su estilo", "Comentarios solo cuando el piloto los pide"], a: 1, why: "Una frase corta, conocida y con unidades se entiende a la primera aun con carga de trabajo alta." },
    { q: "El principio de autoridad en cabina implica que:", o: ["Cualquier tripulante puede decir ABORTO", "Solo el piloto al mando puede ordenar un aborto", "El aborto requiere acuerdo de ambos pilotos", "Solo el médico puede abortar por razones del paciente"], a: 0, why: "La autoridad final es del piloto al mando, pero cualquier tripulante puede pedir el aborto y se ejecuta sin discusión ni culpa." },
    { q: "Ante la transferencia de mandos, lo correcto es:", o: ["Gesto con la mano para no saturar el intercomunicador", "Soltar los mandos cuando el otro piloto los toma", "Frase de transferencia con confirmación verbal", "Transferencia implícita: quien ve el suelo toma los mandos"], a: 2, why: "Sin una frase y su confirmación puede haber dos pilotos en los mandos, o ninguno." },
    { q: "En LQ-FKA, el señalero:", o: ["Era un bombero profesional con capacitación específica", "Era un mecánico de la dotación con capacitación limitada", "Era un piloto de la empresa en tierra", "Era personal médico del hospital de destino"], a: 1, why: "La investigación señaló que el señalero tenía capacitación limitada, una barrera de apoyo débil." }
  ]
});
