(function () {
  const RANGOS = { facil: [1, 5], medio: [1, 10], dificil: [1, 20] };

  function generarRonda(nivel) {
    const [min, max] = RANGOS[nivel];
    const cantidad = JI.aleatorio.entero(min, max);
    const bicho = JI.aleatorio.elegirSinRepetir(JI.datos.objetos, 1)[0];

    const rangoDistractores = [];
    for (let n = min; n <= max; n++) rangoDistractores.push(n);
    const valores = JI.aleatorio.opciones(cantidad, rangoDistractores, 3);

    const bichitosHtml = Array.from({ length: cantidad })
      .map(() => {
        const giro = JI.aleatorio.entero(-15, 15);
        return `<span style="transform:rotate(${giro}deg)">${bicho}</span>`;
      })
      .join("");

    return {
      textoVoz: "Contá cuántos hay y tocá el número.",
      preguntaHtml: `<div class="grupo-bichitos">${bichitosHtml}</div>`,
      opciones: valores.map((v) => ({ html: String(v), correcta: v === cantidad })),
    };
  }

  JI.motorOpciones.crear({
    idJuego: "contar-bichitos",
    titulo: "Contar Bichitos",
    textoNiveles: "Elegí un nivel para contar bichitos.",
    rondasPorNivel: { facil: 6, medio: 8, dificil: 8 },
    generarRonda,
  });
})();
