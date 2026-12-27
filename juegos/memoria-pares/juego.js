(function () {
  const ID_JUEGO = "memoria-pares";
  const TITULO = "Memoria de Pares";
  const EMOJIS = ["🐶", "🐱", "🐰", "🐻", "🦁", "🐸", "🐵", "🐷", "🐮", "🐔", "🦊", "🐨"];
  const PAREJAS_DIFICILES = [
    { clave: "perro", primera: "🐶", segunda: "🐕" },
    { clave: "gato", primera: "🐱", segunda: "🐈" },
    { clave: "conejo", primera: "🐰", segunda: "🥕" },
    { clave: "oso", primera: "🐻", segunda: "🍯" },
    { clave: "tres", primera: "3", segunda: "🍎🍎🍎" },
    { clave: "cuatro", primera: "4", segunda: "🍓🍓🍓🍓" },
    { clave: "cinco", primera: "5", segunda: "⭐️⭐️⭐️⭐️⭐️" },
    { clave: "seis", primera: "6", segunda: "🟦🟦🟦🟦🟦🟦" },
    { clave: "casa", primera: "🏠", segunda: "🔑" },
    { clave: "leon", primera: "🦁", segunda: "👑" },
  ];

  const CONFIG_NIVELES = {
    facil: { pares: 3, clase: "nivel-facil" },
    medio: { pares: 6, clase: "nivel-medio" },
    dificil: { pares: 10, clase: "nivel-dificil" },
  };

  const raiz = document.getElementById("juego");
  let textoInstruccion = "Elegí un nivel para jugar a la memoria.";

  const cabecera = JI.ui.crearCabecera({
    titulo: TITULO,
    onInicio: () => (window.location.href = "../../index.html"),
    textoInstruccion: () => textoInstruccion,
  });
  raiz.appendChild(cabecera);

  const zonaPantallas = document.createElement("div");
  zonaPantallas.className = "zona-pantallas";
  raiz.appendChild(zonaPantallas);

  let estado = null;

  function mostrarPantallaNiveles() {
    textoInstruccion = "Elegí un nivel para jugar a la memoria.";
    zonaPantallas.innerHTML = "";
    const pantalla = document.createElement("div");
    pantalla.className = "pantalla";
    const titulo = document.createElement("div");
    titulo.className = "instruccion";
    titulo.textContent = "🃏 Memoria de Pares";
    pantalla.appendChild(titulo);
    pantalla.appendChild(
      JI.ui.crearSelectorNiveles({
        estrellasPorNivel: JI.progreso.estrellasPorNivel(ID_JUEGO),
        onElegir: iniciarPartida,
      })
    );
    zonaPantallas.appendChild(pantalla);
    JI.audio.hablar(textoInstruccion);
  }

  function iniciarPartida(nivel) {
    const { pares } = CONFIG_NIVELES[nivel];
    let cartas;

    if (nivel === "dificil") {
      cartas = JI.aleatorio.barajar(
        JI.aleatorio.barajar(PAREJAS_DIFICILES).slice(0, pares).flatMap((pareja, indice) => [
          { id: indice + "a", clave: pareja.clave, imagen: pareja.primera, resuelta: false },
          { id: indice + "b", clave: pareja.clave, imagen: pareja.segunda, resuelta: false },
        ])
      );
    } else {
      const emojisElegidos = JI.aleatorio.barajar(EMOJIS).slice(0, pares);
      cartas = JI.aleatorio.barajar(
        emojisElegidos.flatMap((emoji, indice) => [
          { id: indice + "a", clave: emoji, imagen: emoji, resuelta: false },
          { id: indice + "b", clave: emoji, imagen: emoji, resuelta: false },
        ])
      );
    }

    estado = {
      nivel,
      cartas,
      primeraSeleccionIndice: null,
      bloqueado: false,
      paresResueltos: 0,
      intentosFallidos: 0,
      totalPares: pares,
    };

    textoInstruccion = "Toca dos tarjetas para encontrar las parejas iguales.";
    zonaPantallas.innerHTML = "";

    const pantalla = document.createElement("div");
    pantalla.className = "pantalla";

    const instruccion = document.createElement("div");
    instruccion.className = "instruccion";
    instruccion.textContent = "Encontrá las parejas iguales";
    pantalla.appendChild(instruccion);

    const tablero = document.createElement("div");
    tablero.className = `tablero ${CONFIG_NIVELES[nivel].clase}`;
    cartas.forEach((carta, indice) => {
      const boton = document.createElement("button");
      boton.className = "carta tapada";
      boton.type = "button";
      boton.setAttribute("aria-label", "Tarjeta");
      boton.textContent = "❓";
      boton.addEventListener("click", () => manejarClickCarta(indice, boton));
      tablero.appendChild(boton);
    });
    pantalla.appendChild(tablero);

    zonaPantallas.appendChild(pantalla);
    JI.audio.hablar(textoInstruccion);
  }

  function manejarClickCarta(indice, boton) {
    if (!estado || estado.bloqueado) return;
    const carta = estado.cartas[indice];
    if (carta.resuelta || boton.classList.contains("volteada")) return;

    destapar(boton, carta);

    if (estado.primeraSeleccionIndice === null) {
      estado.primeraSeleccionIndice = indice;
      return;
    }

    const indicePrimero = estado.primeraSeleccionIndice;
    const primeraCarta = estado.cartas[indicePrimero];
    estado.primeraSeleccionIndice = null;
    estado.bloqueado = true;

    const botonPrimero = zonaPantallas.querySelectorAll(".carta")[indicePrimero];

    if (primeraCarta.clave === carta.clave) {
      setTimeout(() => {
        marcarResuelta(botonPrimero, primeraCarta);
        marcarResuelta(boton, carta);
        JI.audio.sonidoAcierto();
        JI.ui.destello("✅");
        estado.paresResueltos++;
        estado.bloqueado = false;
        if (estado.paresResueltos === estado.totalPares) {
          setTimeout(terminarPartida, 500);
        }
      }, 350);
    } else {
      estado.intentosFallidos++;
      setTimeout(() => {
        JI.audio.sonidoError();
        botonPrimero.classList.add("error-suave");
        boton.classList.add("error-suave");
        setTimeout(() => {
          tapar(botonPrimero, primeraCarta);
          tapar(boton, carta);
          botonPrimero.classList.remove("error-suave");
          boton.classList.remove("error-suave");
          estado.bloqueado = false;
        }, 500);
      }, 400);
    }
  }

  function destapar(boton, carta) {
    boton.classList.remove("tapada");
    boton.classList.add("volteada");
    boton.textContent = carta.imagen;
  }

  function tapar(boton) {
    boton.classList.add("tapada");
    boton.classList.remove("volteada");
    boton.textContent = "❓";
  }

  function marcarResuelta(boton, carta) {
    carta.resuelta = true;
    boton.classList.add("resuelta", "acierto");
    boton.disabled = true;
  }

  function calcularEstrellas() {
    if (estado.intentosFallidos === 0) return 3;
    if (estado.intentosFallidos <= estado.totalPares) return 2;
    return 1;
  }

  function terminarPartida() {
    const estrellas = calcularEstrellas();
    JI.progreso.guardarEstrellas(ID_JUEGO, estado.nivel, estrellas);
    JI.audio.sonidoFinal();
    textoInstruccion = "¡Muy bien! Terminaste el juego.";
    zonaPantallas.innerHTML = "";
    zonaPantallas.appendChild(
      JI.ui.crearPantallaFinal({
        estrellas,
        onJugarOtraVez: mostrarPantallaNiveles,
        onInicio: () => (window.location.href = "../../index.html"),
      })
    );
    JI.audio.hablar(textoInstruccion);
  }

  mostrarPantallaNiveles();
})();
