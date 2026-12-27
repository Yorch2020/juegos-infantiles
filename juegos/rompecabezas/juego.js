(function () {
  const ID_JUEGO = "rompecabezas";
  const CANTIDAD_PIEZAS = 9;
  const IMAGENES = [
    { archivo: "escena.svg", nombre: "La casita del jardín" },
    { archivo: "fondo-marino.svg", nombre: "Aventura submarina" },
    { archivo: "viaje-espacial.svg", nombre: "Viaje espacial" },
    { archivo: "selva-dinosaurios.svg", nombre: "Dinosaurios en la selva" },
  ];
  const raiz = document.getElementById("juego");
  let arrastreActivo = null;
  let ignorarSiguienteClick = false;
  let imagenActual = null;

  raiz.appendChild(
    JI.ui.crearCabecera({
      titulo: "Rompecabezas 3x3",
      onInicio: () => (window.location.href = "../../index.html"),
      mostrarSonido: false,
    })
  );

  const zonaPantallas = document.createElement("div");
  zonaPantallas.className = "zona-pantallas";
  raiz.appendChild(zonaPantallas);

  function moverPieza(evento) {
    if (!arrastreActivo || evento.pointerId !== arrastreActivo.pointerId) return;

    const desplazamiento = Math.hypot(
      evento.clientX - arrastreActivo.inicioX,
      evento.clientY - arrastreActivo.inicioY
    );
    if (!arrastreActivo.iniciada && desplazamiento < 6) return;

    if (!arrastreActivo.iniciada) {
      arrastreActivo.iniciada = true;
      arrastreActivo.pieza.classList.add("arrastrando");
      Object.assign(arrastreActivo.pieza.style, {
        position: "fixed",
        left: `${arrastreActivo.rect.left}px`,
        top: `${arrastreActivo.rect.top}px`,
        width: `${arrastreActivo.rect.width}px`,
        height: `${arrastreActivo.rect.height}px`,
        zIndex: "1000",
        pointerEvents: "none",
        margin: "0",
      });
    }

    arrastreActivo.pieza.style.left = `${evento.clientX - arrastreActivo.offsetX}px`;
    arrastreActivo.pieza.style.top = `${evento.clientY - arrastreActivo.offsetY}px`;
  }

  function restaurarEstilosPieza(pieza) {
    ["position", "left", "top", "width", "height", "zIndex", "pointerEvents", "margin"].forEach((propiedad) => {
      pieza.style.removeProperty(propiedad.replace(/[A-Z]/g, (letra) => `-${letra.toLowerCase()}`));
    });
    pieza.classList.remove("arrastrando");
  }

  function soltarPieza(evento) {
    if (!arrastreActivo || evento.pointerId !== arrastreActivo.pointerId) return;

    const arrastre = arrastreActivo;
    arrastreActivo = null;

    if (!arrastre.iniciada) {
      seleccionarPieza(arrastre.indice);
      return;
    }

    ignorarSiguienteClick = true;
    setTimeout(() => {
      ignorarSiguienteClick = false;
    }, 0);

    const elementoDebajo = document.elementFromPoint(evento.clientX, evento.clientY);
    const destino = elementoDebajo && elementoDebajo.closest(".destino-rompecabezas");
    restaurarEstilosPieza(arrastre.pieza);

    if (destino) {
      colocarPieza(arrastre.indice, Number(destino.dataset.destino), destino);
    } else {
      zonaPantallas.querySelector(".estado-rompecabezas").textContent =
        "Suelta la pieza sobre el tablero para probar.";
    }
  }

  function cancelarArrastre(evento) {
    if (!arrastreActivo || evento.pointerId !== arrastreActivo.pointerId) return;
    const arrastre = arrastreActivo;
    arrastreActivo = null;
    if (arrastre.iniciada) {
      restaurarEstilosPieza(arrastre.pieza);
      zonaPantallas.querySelector(".estado-rompecabezas").textContent =
        "Movimiento cancelado. Puedes intentarlo otra vez.";
    }
  }

  window.addEventListener("pointermove", moverPieza);
  window.addEventListener("pointerup", soltarPieza);
  window.addEventListener("pointercancel", cancelarArrastre);

  function crearPieza(indice) {
    const pieza = document.createElement("button");
    const fila = Math.floor(indice / 3);
    const columna = indice % 3;
    pieza.className = "pieza-rompecabezas";
    pieza.type = "button";
    pieza.dataset.pieza = indice;
    pieza.setAttribute("aria-label", `Pieza ${indice + 1}`);
    pieza.style.backgroundPosition = `${columna * 50}% ${fila * 50}%`;
    pieza.addEventListener("pointerdown", (evento) => {
      if (evento.button !== 0 || pieza.classList.contains("colocada")) return;
      evento.preventDefault();
      pieza.focus();
      const rect = pieza.getBoundingClientRect();
      arrastreActivo = {
        indice,
        pieza,
        pointerId: evento.pointerId,
        inicioX: evento.clientX,
        inicioY: evento.clientY,
        offsetX: evento.clientX - rect.left,
        offsetY: evento.clientY - rect.top,
        rect,
        iniciada: false,
      };
      pieza.setPointerCapture(evento.pointerId);
    });
    pieza.addEventListener("click", () => {
      if (!ignorarSiguienteClick) seleccionarPieza(indice);
    });
    return pieza;
  }

  function seleccionarPieza(indice) {
    zonaPantallas.querySelectorAll(".pieza-rompecabezas.seleccionada").forEach((pieza) => {
      pieza.classList.remove("seleccionada");
    });
    const pieza = zonaPantallas.querySelector(`[data-pieza="${indice}"]`);
    if (pieza && !pieza.classList.contains("colocada")) {
      pieza.classList.add("seleccionada");
      zonaPantallas.dataset.piezaSeleccionada = indice;
      zonaPantallas.querySelector(".estado-rompecabezas").textContent =
        `Pieza ${indice + 1} seleccionada. Elige el lugar donde encaja.`;
    }
  }

  function mostrarError(destino) {
    destino.classList.remove("error-suave");
    void destino.offsetWidth;
    destino.classList.add("error-suave");
    JI.audio.sonidoError();
    zonaPantallas.querySelector(".estado-rompecabezas").textContent =
      "¡Casi! Prueba en otro espacio.";
    setTimeout(() => destino.classList.remove("error-suave"), 300);
  }

  function colocarPieza(indicePieza, indiceDestino, destino) {
    if (destino.firstElementChild) {
      mostrarError(destino);
      return;
    }

    if (indicePieza !== indiceDestino) {
      mostrarError(destino);
      return;
    }

    const pieza = zonaPantallas.querySelector(`[data-pieza="${indicePieza}"]`);
    if (!pieza || pieza.classList.contains("colocada")) return;

    destino.appendChild(pieza);
    pieza.classList.remove("seleccionada");
    pieza.classList.add("colocada");
    if (zonaPantallas.dataset.piezaSeleccionada === String(indicePieza)) {
      delete zonaPantallas.dataset.piezaSeleccionada;
    }
    destino.classList.remove("vacio");
    zonaPantallas.querySelector(".estado-rompecabezas").textContent = "¡Muy bien! Esa pieza encaja.";
    JI.audio.sonidoAcierto();

    const colocadas = zonaPantallas.querySelectorAll(".pieza-rompecabezas.colocada").length;
    if (colocadas === CANTIDAD_PIEZAS) {
      setTimeout(terminarPartida, 500);
    }
  }

  function crearPantallaRompecabezas(cambiarImagen = false) {
    if (!imagenActual || cambiarImagen) {
      const opciones = imagenActual
        ? IMAGENES.filter((imagen) => imagen.archivo !== imagenActual.archivo)
        : IMAGENES;
      imagenActual = JI.aleatorio.elegirSinRepetir(opciones, 1)[0];
    }

    zonaPantallas.innerHTML = "";
    delete zonaPantallas.dataset.piezaSeleccionada;

    const pantalla = document.createElement("section");
    pantalla.className = "pantalla pantalla-rompecabezas";
    pantalla.style.setProperty("--imagen-rompecabezas", `url("${imagenActual.archivo}")`);

    const instruccion = document.createElement("div");
    instruccion.className = "instruccion";
    instruccion.textContent = "Completa la imagen colocando las 9 piezas.";
    pantalla.appendChild(instruccion);

    const controles = document.createElement("div");
    controles.className = "controles-rompecabezas";

    const botonModelo = document.createElement("button");
    botonModelo.className = "boton-control-rompecabezas";
    botonModelo.type = "button";
    botonModelo.textContent = "👀 Ver imagen";
    botonModelo.setAttribute("aria-pressed", "false");
    botonModelo.addEventListener("click", () => {
      const visible = botonModelo.getAttribute("aria-pressed") !== "true";
      botonModelo.setAttribute("aria-pressed", String(visible));
      botonModelo.textContent = visible ? "🙈 Ocultar imagen" : "👀 Ver imagen";
      tablero.classList.toggle("mostrando-modelo", visible);
    });

    const botonCambiarImagen = document.createElement("button");
    botonCambiarImagen.className = "boton-control-rompecabezas";
    botonCambiarImagen.type = "button";
    botonCambiarImagen.textContent = "🖼️ Cambiar imagen";
    botonCambiarImagen.addEventListener("click", () => crearPantallaRompecabezas(true));

    const botonMezclar = document.createElement("button");
    botonMezclar.className = "boton-control-rompecabezas";
    botonMezclar.type = "button";
    botonMezclar.textContent = "🔀 Mezclar de nuevo";
    botonMezclar.addEventListener("click", () => crearPantallaRompecabezas());

    controles.append(botonModelo, botonCambiarImagen, botonMezclar);
    pantalla.appendChild(controles);

    const nombreImagen = document.createElement("div");
    nombreImagen.className = "nombre-imagen-rompecabezas";
    nombreImagen.textContent = imagenActual.nombre;
    pantalla.appendChild(nombreImagen);

    const area = document.createElement("div");
    area.className = "area-rompecabezas";

    const seccionTablero = document.createElement("section");
    seccionTablero.className = "seccion-piezas";
    const tituloTablero = document.createElement("h2");
    tituloTablero.textContent = "Tablero";
    const tablero = document.createElement("div");
    tablero.className = "tablero-rompecabezas";
    tablero.setAttribute("aria-label", "Tablero de rompecabezas");

    const seccionBandeja = document.createElement("section");
    seccionBandeja.className = "seccion-piezas";
    const tituloBandeja = document.createElement("h2");
    tituloBandeja.textContent = "Piezas";
    const bandeja = document.createElement("div");
    bandeja.className = "bandeja-rompecabezas";
    bandeja.setAttribute("aria-label", "Piezas mezcladas");

    for (let indice = 0; indice < CANTIDAD_PIEZAS; indice++) {
      const destino = document.createElement("button");
      destino.className = "destino-rompecabezas";
      destino.classList.add("vacio");
      destino.type = "button";
      destino.dataset.destino = indice;
      destino.setAttribute("aria-label", `Lugar ${indice + 1}`);
      destino.addEventListener("click", () => {
        const seleccionada = zonaPantallas.dataset.piezaSeleccionada;
        if (seleccionada !== undefined) {
          colocarPieza(Number(seleccionada), indice, destino);
        }
      });
      tablero.appendChild(destino);
    }

    JI.aleatorio.barajar(Array.from({ length: CANTIDAD_PIEZAS }, (_, indice) => indice))
      .forEach((indice) => bandeja.appendChild(crearPieza(indice)));

    seccionTablero.append(tituloTablero, tablero);
    seccionBandeja.append(tituloBandeja, bandeja);
    area.append(seccionTablero, seccionBandeja);
    pantalla.appendChild(area);

    const estado = document.createElement("div");
    estado.className = "estado-rompecabezas";
    estado.setAttribute("aria-live", "polite");
    estado.textContent = "Arrastra una pieza hasta el espacio que le corresponde.";
    pantalla.appendChild(estado);
    zonaPantallas.appendChild(pantalla);
  }

  function terminarPartida() {
    if (zonaPantallas.querySelectorAll(".pieza-rompecabezas.colocada").length !== CANTIDAD_PIEZAS) return;
    JI.progreso.guardarEstrellas(ID_JUEGO, "facil", 3);
    JI.audio.sonidoFinal();
    zonaPantallas.innerHTML = "";
    zonaPantallas.appendChild(
      JI.ui.crearPantallaFinal({
        estrellas: 3,
        onJugarOtraVez: () => crearPantallaRompecabezas(true),
        onInicio: () => (window.location.href = "../../index.html"),
      })
    );
  }

  crearPantallaRompecabezas();
})();
