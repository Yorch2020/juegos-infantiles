(function () {
  const PARES_POR_RONDA = { facil: 3, medio: 3, dificil: 4 };

  function generarRonda(nivel) {
    const cantidad = PARES_POR_RONDA[nivel];
    const elegidas = JI.aleatorio.elegirSinRepetir(JI.datos.ingles, cantidad);

    return {
      textoVoz: "Arrastrá cada dibujo hasta su nombre en inglés.",
      piezas: elegidas.map((entrada, i) => ({ id: "o" + i, html: entrada.emoji })),
      destinos: elegidas.map((entrada, i) => ({
        id: "d" + i,
        aceptaId: "o" + i,
        html: `<span class="texto-palabra">${entrada.palabra}</span><button type="button" class="hablar-palabra" data-palabra="${entrada.palabra}" aria-label="Escuchar">🔊</button>`,
      })),
    };
  }

  // Al tocar el parlante de una palabra, se escucha su pronunciación en inglés.
  document.addEventListener("click", (evento) => {
    const boton = evento.target.closest(".hablar-palabra");
    if (boton) JI.audio.hablar(boton.dataset.palabra, "en-US");
  });

  JI.motorArrastrar.crear({
    idJuego: "ingles-parejas",
    titulo: "Palabras en Inglés",
    textoNiveles: "Elegí un nivel para aprender palabras en inglés.",
    rondasPorNivel: { facil: 2, medio: 3, dificil: 3 },
    generarRonda,
  });
})();
