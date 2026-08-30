(function () {
  function generarSuma(maximo) {
    const a = JI.aleatorio.entero(1, maximo - 1);
    const b = JI.aleatorio.entero(1, maximo - a);
    return { a, b, resultado: a + b, operador: "+", esResta: false };
  }

  function generarResta() {
    const a = JI.aleatorio.entero(3, 10);
    const b = JI.aleatorio.entero(1, a - 1);
    return { a, b, resultado: a - b, operador: "−", esResta: true };
  }

  function generarRonda(nivel) {
    const maximoPorNivel = { facil: 5, medio: 10, dificil: 10 };
    const usarResta = nivel === "dificil" && Math.random() < 0.5;
    const cuenta = usarResta ? generarResta() : generarSuma(maximoPorNivel[nivel]);
    const fruta = JI.aleatorio.elegirSinRepetir(JI.datos.frutas, 1)[0];

    const grupoAHtml = Array.from({ length: cuenta.a })
      .map((_, i) => `<span class="${cuenta.esResta && i >= cuenta.a - cuenta.b ? "quitada" : ""}">${fruta}</span>`)
      .join("");
    const grupoBHtml = cuenta.esResta ? "" : Array.from({ length: cuenta.b }).map(() => `<span>${fruta}</span>`).join("");

    const preguntaHtml = cuenta.esResta
      ? `<div class="cuenta-frutas"><div class="grupo-frutas">${grupoAHtml}</div></div>`
      : `<div class="cuenta-frutas">
          <div class="grupo-frutas">${grupoAHtml}</div>
          <div class="operador-cuenta">+</div>
          <div class="grupo-frutas">${grupoBHtml}</div>
        </div>`;

    const rango = [];
    for (let n = 0; n <= 12; n++) rango.push(n);
    const valores = JI.aleatorio.opciones(cuenta.resultado, rango, 3);

    return {
      textoVoz: cuenta.esResta ? "¿Cuántas quedan?" : "¿Cuánto es en total?",
      preguntaHtml,
      opciones: valores.map((v) => ({ html: String(v), correcta: v === cuenta.resultado })),
    };
  }

  JI.motorOpciones.crear({
    idJuego: "sumas-frutas",
    titulo: "Sumas con Frutas",
    textoNiveles: "Elegí un nivel para sumar frutas.",
    rondasPorNivel: { facil: 6, medio: 8, dificil: 8 },
    generarRonda,
  });
})();
