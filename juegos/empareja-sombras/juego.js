(function () {
  const PARES_POR_NIVEL = { facil: 3, medio: 4, dificil: 5 };

  function generarRonda(nivel) {
    const cantidad = PARES_POR_NIVEL[nivel];
    const objetos = JI.aleatorio.elegirSinRepetir(JI.datos.objetos, cantidad);

    return {
      textoVoz: "Arrastrá cada dibujo sobre su sombra.",
      piezas: objetos.map((emoji, i) => ({ id: "o" + i, html: emoji })),
      destinos: objetos.map((emoji, i) => ({ id: "d" + i, aceptaId: "o" + i, html: `<span class="silueta">${emoji}</span>` })),
    };
  }

  JI.motorArrastrar.crear({
    idJuego: "empareja-sombras",
    titulo: "Empareja Sombras",
    textoNiveles: "Elegí un nivel para emparejar sombras.",
    rondasPorNivel: { facil: 1, medio: 1, dificil: 1 },
    generarRonda,
  });
})();
