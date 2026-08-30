(function () {
  const RANGOS = { facil: [0, 3], medio: [0, 6], dificil: [0, 6] };

  function puntosHtml(cantidad) {
    if (cantidad === 0) return `<span>0</span>`;
    const puntos = Array.from({ length: cantidad }).map(() => `<span class="punto-domino"></span>`).join("");
    return `<div class="ficha-domino">${puntos}</div>`;
  }

  function cifraHtml(cantidad) {
    return `<div class="ficha-domino">${cantidad}</div>`;
  }

  function generarRonda(nivel) {
    const [min, max] = RANGOS[nivel];
    const valor = JI.aleatorio.entero(min, max);
    const rango = [];
    for (let n = min; n <= max; n++) rango.push(n);
    const valores = JI.aleatorio.opciones(valor, rango, 3);

    const esDificil = nivel === "dificil";
    const huecoHtml = puntosHtml(valor);

    const piezas = valores.map((v, i) => ({
      id: "p" + i,
      html: esDificil ? cifraHtml(v) : puntosHtml(v),
    }));
    const idCorrecta = "p" + valores.indexOf(valor);

    return {
      textoVoz: esDificil
        ? "Arrastrá el número que es igual a la cantidad de puntos."
        : "Arrastrá la ficha que tiene la misma cantidad de puntos.",
      piezas,
      destinos: [{ id: "hueco", aceptaId: idCorrecta, html: huecoHtml }],
    };
  }

  JI.motorArrastrar.crear({
    idJuego: "domino-numeros",
    titulo: "Dominó de Números",
    textoNiveles: "Elegí un nivel para jugar al dominó.",
    rondasPorNivel: { facil: 5, medio: 6, dificil: 6 },
    generarRonda,
  });
})();
