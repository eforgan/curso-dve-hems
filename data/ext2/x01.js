AMPLIAR("m01", {
  chapters: [
    {
      title: "Ampliación: umbrales sensoriales, parpadeo del rotor y ejemplos de cabina",
      html: `
<p>Este capítulo profundiza en <strong>por qué</strong> el cuerpo deja de ser un instrumento confiable cuando desaparece la visión, con números concretos que el piloto puede recordar en vuelo. La idea central del boletín de la JST es simple: cuando se pierde la visión, “el sistema vestibular adquiere un papel predominante para mantener la orientación espacial” (JST, 2026, §1). El problema es que el sistema vestibular fue diseñado para caminar, no para volar.</p>
<h3>El umbral de detección: los giros que el oído no siente</h3>
<p>Los canales semicirculares solo detectan <em>aceleraciones</em> angulares, y por debajo de un umbral no las detectan en absoluto. El material de instrucción de la FAA cita un umbral del orden de <strong>2° por segundo</strong>: una rotación más lenta puede pasar inadvertida (FAA, <em>Helicopter Flying Handbook</em> y <em>Pilot's Handbook of Aeronautical Knowledge</em>, capítulos de fisiología). Además, en un giro sostenido el líquido del canal “alcanza” al movimiento en unos 10 a 20 segundos y la sensación de giro desaparece: el piloto siente que vuela nivelado aunque siga virando.</p>
${H.key("Ejemplo trabajado: el alabeo que nadie sintió", `<p>Durante una aproximación final en polvo el piloto mira la tableta para confirmar la frecuencia del señalero. El helicóptero empieza a inclinarse a razón de <strong>1,5° por segundo</strong>, por debajo del umbral. Diez segundos después:</p>
<p style="text-align:center"><strong>1,5 °/s × 10 s = 15° de inclinación</strong></p>
<p>El piloto no sintió nada. Cuando vuelve a mirar afuera, la nube de polvo le muestra un “horizonte” que se mueve con él. Si corrige hacia ese horizonte falso, puede aumentar la inclinación en lugar de reducirla. La única referencia válida es el indicador de actitud (ADI). Por eso el callout del monitor “ALABEO 15 DERECHA” vale más que la sensación del piloto que vuela.</p>`)}
<h3>Tres ilusiones que el curso no había detallado</h3>
<table>
<tr><th>Ilusión</th><th>Qué ocurre</th><th>Situación típica en HEMS</th><th>Contramedida</th></tr>
<tr><td><strong>Coriolis</strong></td><td>Mover la cabeza en otro plano durante un giro estimula dos canales a la vez y produce una sensación violenta de rotación.</td><td>Girar la cabeza para buscar al señalero o hablar con el médico durante un viraje a baja altura.</td><td>Mover la cabeza despacio; anunciar “mirando afuera” y dejar los instrumentos al otro tripulante.</td></tr>
<tr><td><strong>Parpadeo (flicker vertigo)</strong></td><td>La luz cortada por las palas a ciertas frecuencias puede causar náuseas, desorientación y, en personas susceptibles, convulsiones. La FAA la asocia a frecuencias de aproximadamente 4 a 20 ciclos por segundo.</td><td>Sol bajo detrás del rotor; faro anticolisión o reflector reflejado en el polvo.</td><td>Cambiar el rumbo, apagar luces estroboscópicas en el polvo, no mirar a través del disco.</td></tr>
<tr><td><strong>Autocinesis</strong></td><td>Una luz fija mirada en la oscuridad parece moverse.</td><td>Mirar fijo una sola luz del sitio de aterrizaje nocturno.</td><td>Barrer con la vista; usar varias referencias y el radioaltímetro.</td></tr>
</table>
${H.src("FAA. <em>Pilot's Handbook of Aeronautical Knowledge</em>, cap. 17 «Aeromedical Factors»; FAA. <em>Helicopter Flying Handbook</em>.")}
<h3>Ejemplo trabajado: la ilusión somatogravítica en el despegue nocturno</h3>
<p>Al acelerar hacia adelante, el otolito no distingue entre aceleración y cabeceo: la aceleración se siente como “nariz arriba”. Una aceleración de 0,2 g produce una sensación de cabeceo de unos 11° (arctan 0,2 ≈ 11°). Un piloto sin horizonte visible tiende a bajar la nariz para “corregir”, lo que aumenta la aceleración y refuerza la ilusión. Es el mecanismo que el NTSB describió en el accidente del S-76B en Calabasas: el piloto informó que estaba ascendiendo cuando en realidad descendía (NTSB/AAR-21/01). La contramedida es fijar una actitud de ascenso en el ADI y sostenerla hasta tener altura de seguridad, sin importar lo que diga el cuerpo.</p>
${H.warn("Lo que dicen las fuentes, en una frase", "<p>La sensación corporal no es información de vuelo cuando falta la visión. El piloto que vuela mira los instrumentos; el piloto que monitorea mira afuera y canta lo que ve. El boletín pide exactamente ese reparto de tareas en el entrenamiento (JST, 2026, §5.4.4).</p>")}
<h3>Caso analizado: la secuencia de un aterrizaje en polvo vista desde la fisiología</h3>
<p>Tomemos el suceso LQ-FKA (JST, 2026, §4). Entre uno y dos metros de altura “el flujo descendente generado por el rotor principal levantó una gran cantidad de tierra, lo que provocó una pérdida súbita de referencias visuales”. A esa altura no hay tiempo para una transición ordenada a instrumentos. Desde la fisiología, se combinan tres efectos: la nube que se mueve llena el campo visual y produce ilusión de desplazamiento (vección); el sistema vestibular no detecta la deriva lenta; y la carga de trabajo sube de golpe. El resultado fue un contacto con rebote y una excedencia del momento de mástil del 109,3 %. La lección para la percepción es que, cuanto más cerca del suelo se pierde la visual, menos útil es intentar “ver” y más importante es haber decidido de antemano qué hacer: continuar con actitud nivelada y descenso suave, o abortar con potencia y actitud por instrumentos.</p>`
    }
  ],
  quiz: [
    { q: "Según el material de la FAA, una rotación más lenta que alrededor de 2° por segundo:", o: ["Puede no ser detectada por los canales semicirculares", "Siempre se siente con claridad aunque sea lenta", "Solo se detecta si el piloto tiene los ojos abiertos", "Se percibe como una aceleración lineal hacia adelante"], a: 0, why: "Por debajo del umbral vestibular el giro pasa inadvertido; solo el ADI lo muestra." },
    { q: "Si el helicóptero se inclina 1,5°/s durante 10 s sin que el piloto lo note, la inclinación será de:", o: ["1,5°", "5°", "30°", "15°"], a: 3, why: "1,5 °/s × 10 s = 15°." },
    { q: "La ilusión de parpadeo (flicker vertigo) se relaciona con:", o: ["La vibración del rotor transmitida al asiento", "La falta de oxígeno en altura", "Luz cortada por las palas a ciertas frecuencias", "El ruido del motor"], a: 2, why: "La FAA la asocia a frecuencias de aproximadamente 4 a 20 ciclos por segundo." }
  ],
  refs: ["FAA. <em>Pilot's Handbook of Aeronautical Knowledge</em> (FAA-H-8083-25), cap. 17 «Aeromedical Factors»: umbral vestibular, Coriolis, parpadeo y autocinesis.", "JST (2026). <em>Boletín Helicópteros: entornos visuales degradados</em>, §1, §4 y §5.4.4."],
  links: ["fsfSD", "vertIIMC"],
  videos: ["ntsbAlaska"]
});
