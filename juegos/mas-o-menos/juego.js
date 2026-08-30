(function () {
  const CONF = {
    facil: { max: 5, diferenciaMinima: 2 },
    medio: { max: 10, diferenciaMinima: 2 },
    dificil: { max: 20, diferenciaMinima: 1 },
  };

  function generarPar(nivel) {
    const { max, diferenciaMinima } = CONF[nivel];
    if (Math.random() < 0.2) {
      const igual = JI.aleatorio.entero(1, max);
      return { a: igual, b: igual };
    }
    let a = JI.aleatorio.entero(1, max);
    let b = JI.aleatorio.entero(1, max);
    while (Math.abs(a - b) < diferenciaMinima) {
      a = JI.aleatorio.entero(1, max);
      b = JI.aleatorio.entero(1, max);
    }
    return { a, b };
  }

  function grupoHtml(objeto, cantidad) {
    const items = Array.from({ length: cantidad }).map(() => `<span>${objeto}</span>`).join("");
    return `<div class="grupo-comparar">${items}</div>`;
  }

  function generarRonda(nivel) {
    const { a, b } = generarPar(nivel);
    const objeto = JI.aleatorio.elegirSinRepetir(JI.datos.objetos, 1)[0];

    const opciones = JI.aleatorio.barajar([
      { html: grupoHtml(objeto, a), correcta: a > b },
      { html: grupoHtml(objeto, b), correcta: b > a },
      { html: `<span class="boton-igual">=</span>`, correcta: a === b },
    ]);

    return {
      textoVoz: "Tocá el grupo que tiene más. Si son iguales, tocá el signo igual.",
      claseOpcion: "boton-grupo",
      opciones,
    };
  }

  JI.motorOpciones.crear({
    idJuego: "mas-o-menos",
    titulo: "¿Cuál tiene más?",
    textoNiveles: "Elegí un nivel para comparar cantidades.",
    rondasPorNivel: { facil: 6, medio: 8, dificil: 8 },
    generarRonda,
  });
})();
