(function () {
  const LARGO_POR_NIVEL = { facil: 3, medio: 4, dificil: 5 };

  function generarRonda(nivel) {
    const largo = LARGO_POR_NIVEL[nivel];
    const candidatas = JI.datos.palabras.filter((p) => p.palabra.length === largo);
    const entrada = JI.aleatorio.elegirSinRepetir(candidatas, 1)[0];
    const letras = entrada.palabra.split("");

    return {
      textoVoz: `Armá la palabra con las letras. Es un o una ${entrada.palabra}.`,
      promptHtml: `<div class="emoji-grande">${entrada.emoji}</div>`,
      piezas: letras.map((letra) => ({ id: letra, html: letra })),
      destinos: letras.map((letra) => ({ id: "slot", aceptaId: letra, html: "" })),
    };
  }

  JI.motorArrastrar.crear({
    idJuego: "forma-la-palabra",
    titulo: "Forma la Palabra",
    textoNiveles: "Elegí un nivel para formar palabras.",
    rondasPorNivel: { facil: 3, medio: 3, dificil: 3 },
    generarRonda,
  });
})();
