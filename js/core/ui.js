(function () {
  function crearCabecera({ titulo, onInicio, textoInstruccion, mostrarSonido = true }) {
    const cabecera = document.createElement("div");
    cabecera.className = "cabecera-juego";
    cabecera.innerHTML = `
      <button class="boton-icono" type="button" aria-label="Volver al inicio">🏠</button>
      <div class="titulo-juego">${titulo}</div>
      ${
        mostrarSonido
          ? `<button class="boton-icono" type="button" aria-label="Escuchar instrucción">🔊</button>`
          : `<span class="boton-icono" aria-hidden="true"></span>`
      }
    `;
    const [botonInicio, botonSonido] = cabecera.querySelectorAll("button");
    botonInicio.addEventListener("click", onInicio);
    if (mostrarSonido) {
      botonSonido.addEventListener("click", () => window.JI.audio.hablar(textoInstruccion()));
    }
    return cabecera;
  }

  function crearSelectorNiveles({ estrellasPorNivel, onElegir }) {
    const niveles = [
      { id: "facil", etiqueta: "Fácil" },
      { id: "medio", etiqueta: "Medio" },
      { id: "dificil", etiqueta: "Difícil" },
    ];
    const contenedor = document.createElement("div");
    contenedor.className = "selector-niveles";
    niveles.forEach(({ id, etiqueta }) => {
      const boton = document.createElement("button");
      boton.className = "boton-nivel";
      const estrellas = estrellasPorNivel[id] || 0;
      boton.innerHTML = `
        <span>${etiqueta}</span>
        <span class="estrellas-nivel">${"⭐".repeat(estrellas) || "☆☆☆"}</span>
      `;
      boton.addEventListener("click", () => onElegir(id));
      contenedor.appendChild(boton);
    });
    return contenedor;
  }

  function crearPantallaFinal({ estrellas, onJugarOtraVez, onInicio }) {
    const contenedor = document.createElement("div");
    contenedor.className = "pantalla";
    contenedor.innerHTML = `
      <div class="trofeo-final">🏆</div>
      <div class="mensaje-final">¡GANASTE!</div>
      <div class="estrellas-final">${"⭐".repeat(estrellas)}${"☆".repeat(3 - estrellas)}</div>
      <div class="botonera-final">
        <button class="boton-grande" type="button">🔁 Jugar otra vez</button>
        <button class="boton-grande" type="button">🏠 Inicio</button>
      </div>
    `;
    const [botonOtraVez, botonInicio] = contenedor.querySelectorAll("button");
    botonOtraVez.addEventListener("click", onJugarOtraVez);
    botonInicio.addEventListener("click", onInicio);
    return contenedor;
  }

  // Señal grande y breve de "¡correcto!" en el centro de la pantalla, para que
  // el acierto sea inconfundible aunque el niño no lea o no haya sonido.
  function destello(emoji) {
    const el = document.createElement("div");
    el.className = "destello-acierto";
    el.textContent = emoji;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 700);
  }

  window.JI = window.JI || {};
  window.JI.ui = { crearCabecera, crearSelectorNiveles, crearPantallaFinal, destello };
})();
