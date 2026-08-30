(function () {
  const ID_JUEGO = "secuencia-colores";
  const TITULO = "Secuencia de Colores";
  const URL_INICIO = "../../index.html";

  const COLORES = [
    { id: "rojo", color: "#ff5252", frecuencia: 329.63 },
    { id: "azul", color: "#4d96ff", frecuencia: 261.63 },
    { id: "amarillo", color: "#ffd93d", frecuencia: 392.0 },
    { id: "verde", color: "#6bcb77", frecuencia: 220.0 },
  ];
  const LARGO_POR_NIVEL = { facil: 4, medio: 6, dificil: 8 };
  const TOTAL_RONDAS = { facil: 3, medio: 3, dificil: 3 };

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
  let botones = [];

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
    estado = { nivel, ronda: 0, totalRondas: TOTAL_RONDAS[nivel], errores: 0, largo: LARGO_POR_NIVEL[nivel] };
    siguienteRonda();
  }

  function crearTablero() {
    zona.innerHTML = "";
    const pantalla = document.createElement("div");
    pantalla.className = "pantalla";

    const instruccion = document.createElement("div");
    instruccion.className = "instruccion";
    instruccion.textContent = "Mirá y repetí la secuencia";
    pantalla.appendChild(instruccion);

    const tablero = document.createElement("div");
    tablero.className = "tablero-colores";
    botones = COLORES.map((c, indice) => {
      const boton = document.createElement("button");
      boton.className = "boton-color";
      boton.style.background = c.color;
      boton.disabled = true;
      boton.addEventListener("click", () => manejarClick(indice));
      tablero.appendChild(boton);
      return boton;
    });
    pantalla.appendChild(tablero);
    zona.appendChild(pantalla);
  }

  function siguienteRonda() {
    if (estado.ronda >= estado.totalRondas) return terminarNivel();
    textoInstruccion = "Mirá y repetí la secuencia de colores.";
    crearTablero();
    estado.secuencia = Array.from({ length: estado.largo }, () => JI.aleatorio.entero(0, 3));
    estado.indiceJugador = 0;
    JI.audio.hablar(textoInstruccion);
    setTimeout(() => reproducirSecuencia(estado.secuencia, habilitarEntrada), 600);
  }

  function reproducirSecuencia(secuencia, alTerminar) {
    let i = 0;
    function paso() {
      if (i >= secuencia.length) return alTerminar();
      resaltar(secuencia[i]);
      i++;
      setTimeout(paso, 750);
    }
    paso();
  }

  function resaltar(indiceColor) {
    const boton = botones[indiceColor];
    if (!boton) return;
    boton.classList.add("activo");
    JI.audio.tono([COLORES[indiceColor].frecuencia], 0.35);
    setTimeout(() => boton.classList.remove("activo"), 400);
  }

  function habilitarEntrada() {
    botones.forEach((b) => (b.disabled = false));
  }

  function deshabilitarEntrada() {
    botones.forEach((b) => (b.disabled = true));
  }

  function manejarClick(indice) {
    const esperado = estado.secuencia[estado.indiceJugador];
    if (indice === esperado) {
      resaltar(indice);
      estado.indiceJugador++;
      if (estado.indiceJugador === estado.secuencia.length) {
        deshabilitarEntrada();
        JI.audio.sonidoAcierto();
        JI.ui.destello("✅");
        estado.ronda++;
        setTimeout(siguienteRonda, 700);
      }
    } else {
      estado.errores++;
      JI.audio.sonidoError();
      botones[indice].classList.add("error-suave");
      deshabilitarEntrada();
      setTimeout(() => {
        botones[indice].classList.remove("error-suave");
        estado.indiceJugador = 0;
        reproducirSecuencia(estado.secuencia, habilitarEntrada);
      }, 900);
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
