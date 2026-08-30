(function () {
  const CANTIDAD_OPCIONES = { facil: 3, medio: 4, dificil: 4 };

  function generarRonda(nivel) {
    const categorias = JI.datos.categorias;
    const [principal, otra] = JI.aleatorio.elegirSinRepetir(categorias, 2);
    const cantidad = CANTIDAD_OPCIONES[nivel];

    const items = JI.aleatorio.elegirSinRepetir(principal.items, cantidad - 1).map((emoji) => ({
      html: emoji,
      correcta: false,
    }));
    const intruso = JI.aleatorio.elegirSinRepetir(otra.items, 1)[0];
    items.push({ html: intruso, correcta: true });

    return {
      textoVoz: "Tocá el que no pertenece al grupo.",
      claseOpcion: "boton-grupo",
      opciones: JI.aleatorio.barajar(items),
    };
  }

  JI.motorOpciones.crear({
    idJuego: "el-intruso",
    titulo: "El Intruso",
    textoNiveles: "Elegí un nivel para buscar al intruso.",
    rondasPorNivel: { facil: 6, medio: 8, dificil: 8 },
    generarRonda,
  });
})();
