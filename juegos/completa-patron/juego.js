(function () {
  const FORMAS = ["🔴", "🔵", "🟡", "🟢", "🟣", "🟠"];

  const CONFIGURACION = {
    facil: { unidad: [0, 1], repeticiones: 3, huecoAlFinal: true },
    medio: { unidad: [0, 1, 2], repeticiones: 2, huecoAlFinal: true },
    dificil: { unidad: [0, 0, 1, 1], repeticiones: 2, huecoAlFinal: false },
  };

  function generarRonda(nivel) {
    const conf = CONFIGURACION[nivel];
    const cantidadColores = new Set(conf.unidad).size;
    const colores = JI.aleatorio.elegirSinRepetir(FORMAS, cantidadColores);

    let secuenciaIndices = [];
    for (let i = 0; i < conf.repeticiones; i++) secuenciaIndices = secuenciaIndices.concat(conf.unidad);

    const posHueco = conf.huecoAlFinal ? secuenciaIndices.length - 1 : Math.floor(secuenciaIndices.length / 2);
    const respuesta = colores[secuenciaIndices[posHueco]];

    const secuenciaHtml = secuenciaIndices
      .map((indiceColor, posicion) =>
        posicion === posHueco
          ? `<span class="ficha-patron hueco-patron">❓</span>`
          : `<span class="ficha-patron">${colores[indiceColor]}</span>`
      )
      .join("");

    const valores = JI.aleatorio.opciones(respuesta, FORMAS, 3);
    const piezas = valores.map((v, i) => ({ id: "p" + i, html: v }));
    const idCorrecta = "p" + valores.indexOf(respuesta);

    return {
      textoVoz: "Arrastrá la figura que sigue en el patrón.",
      promptHtml: `<div class="secuencia-patron">${secuenciaHtml}</div>`,
      piezas,
      destinos: [{ id: "hueco", aceptaId: idCorrecta, html: "" }],
    };
  }

  JI.motorArrastrar.crear({
    idJuego: "completa-patron",
    titulo: "Completa el Patrón",
    textoNiveles: "Elegí un nivel para completar patrones.",
    rondasPorNivel: { facil: 5, medio: 6, dificil: 6 },
    generarRonda,
  });
})();
