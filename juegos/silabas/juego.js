(function () {
  const ID_JUEGO = "silabas";
  const TITULO = "Sílabas";
  const URL_INICIO = "../../index.html";
  const RONDAS_POR_NIVEL = { facil: 4, medio: 4, dificil: 4 };

  const raiz = document.getElementById("juego");
  let textoInstruccion = "Elegí un nivel para jugar.";

  const cabecera = JI.ui.crearCabecera({
    titulo: TITULO,
    onInicio: () => (window.location.href = URL_INICIO),
    textoInstruccion: () => textoInstruccion,
  });
  raiz.appendChild(cabecera);

  const zona = document.createElement("div");
  zona.className = "zona-pantallas";
  raiz.appendChild(zona);

  let estado = null;

  function mostrarNiveles() {
    textoInstruccion = "Elegí un nivel para jugar.";
    zona.innerHTML = "";
    const pantalla = document.createElement("div");
    pantalla.className = "pantalla";
    pantalla.appendChild(
      JI.ui.crearSelectorNiveles({
        estrellasPorNivel: JI.progreso.estrellasPorNivel(ID_JUEGO),
        onElegir: iniciarNivel,
      })
    );
    zona.appendChild(pantalla);
    JI.audio.hablar(textoInstruccion);
  }

  function iniciarNivel(nivel) {
    estado = { nivel, ronda: 0, totalRondas: RONDAS_POR_NIVEL[nivel], errores: 0 };
    siguienteRonda();
  }

  function palabrasCandidatas(nivel) {
    const largo = nivel === "facil" ? 2 : 3;
    return JI.datos.palabras.filter((p) => p.silabas.length === largo);
  }

  function distractoresPara(entrada, cantidad) {
    const todasLasSilabas = JI.datos.palabras.flatMap((p) => p.silabas);
    const pool = [...new Set(todasLasSilabas)].filter((s) => !entrada.silabas.includes(s));
    return JI.aleatorio.elegirSinRepetir(pool, cantidad);
  }

  function siguienteRonda() {
    if (estado.ronda >= estado.totalRondas) return terminarNivel();

    const candidatas = palabrasCandidatas(estado.nivel);
    const entrada = JI.aleatorio.elegirSinRepetir(candidatas, 1)[0];
    const cantidadDistractores = estado.nivel === "dificil" ? 2 : 0;
    const distractores = distractoresPara(entrada, cantidadDistractores);
    const opciones = JI.aleatorio.barajar([...entrada.silabas, ...distractores]);

    estado.rondaActual = { entrada, indiceEsperado: 0 };
    textoInstruccion = "Tocá las sílabas en orden para formar la palabra.";

    zona.innerHTML = "";
    const pantalla = document.createElement("div");
    pantalla.className = "pantalla";

    const emoji = document.createElement("div");
    emoji.className = "emoji-grande";
    emoji.textContent = entrada.emoji;
    pantalla.appendChild(emoji);

    const armada = document.createElement("div");
    armada.className = "palabra-armada";
    armada.innerHTML = entrada.silabas.map(() => `<span class="hueco-silaba"></span>`).join("");
    pantalla.appendChild(armada);

    const huecos = armada.querySelectorAll(".hueco-silaba");

    const opcionesEl = document.createElement("div");
    opcionesEl.className = "silabas-opciones";
    opciones.forEach((silaba) => {
      const boton = document.createElement("button");
      boton.className = "boton-silaba";
      boton.textContent = silaba;
      boton.addEventListener("click", () => manejarSilaba(boton, silaba, huecos));
      opcionesEl.appendChild(boton);
    });
    pantalla.appendChild(opcionesEl);

    zona.appendChild(pantalla);
    JI.audio.hablar(textoInstruccion);
  }

  function manejarSilaba(boton, silaba, huecos) {
    const ronda = estado.rondaActual;
    const esperada = ronda.entrada.silabas[ronda.indiceEsperado];

    if (silaba === esperada && !boton.disabled) {
      boton.disabled = true;
      boton.classList.add("acierto");
      huecos[ronda.indiceEsperado].textContent = silaba;
      JI.audio.sonidoAcierto();
      ronda.indiceEsperado++;
      if (ronda.indiceEsperado === ronda.entrada.silabas.length) {
        JI.ui.destello("✅");
        estado.ronda++;
        setTimeout(siguienteRonda, 700);
      }
    } else {
      estado.errores++;
      JI.audio.sonidoError();
      boton.classList.add("error-suave");
      setTimeout(() => boton.classList.remove("error-suave"), 400);
    }
  }

  function calcularEstrellas() {
    if (estado.errores === 0) return 3;
    if (estado.errores <= estado.totalRondas) return 2;
    return 1;
  }

  function terminarNivel() {
    const estrellas = calcularEstrellas();
    JI.progreso.guardarEstrellas(ID_JUEGO, estado.nivel, estrellas);
    JI.audio.sonidoFinal();
    textoInstruccion = "¡Muy bien! Terminaste el juego.";
    zona.innerHTML = "";
    zona.appendChild(
      JI.ui.crearPantallaFinal({
        estrellas,
        onJugarOtraVez: mostrarNiveles,
        onInicio: () => (window.location.href = URL_INICIO),
      })
    );
    JI.audio.hablar(textoInstruccion);
  }

  mostrarNiveles();
})();
