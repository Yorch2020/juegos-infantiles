(function () {
  const LETRAS = ["A", "B", "C", "D", "F", "G", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "V"];
  const CONFUNDIBLES = { B: "D", D: "B", P: "Q", Q: "P", M: "N", N: "M" };
  const CANTIDAD_OPCIONES = { facil: 3, medio: 4, dificil: 4 };

  function generarRonda(nivel) {
    const entrada = JI.aleatorio.elegirSinRepetir(JI.datos.palabras, 1)[0];
    const letraCorrecta = entrada.palabra[0];
    const cantidad = CANTIDAD_OPCIONES[nivel];

    const letras = new Set([letraCorrecta]);
    if (nivel === "dificil" && CONFUNDIBLES[letraCorrecta]) {
      letras.add(CONFUNDIBLES[letraCorrecta]);
    }
    const pool = LETRAS.filter((l) => l !== letraCorrecta);
    while (letras.size < cantidad) {
      letras.add(JI.aleatorio.elegirSinRepetir(pool, 1)[0]);
    }

    const opciones = JI.aleatorio.barajar([...letras]).map((letra) => ({
      html: letra,
      correcta: letra === letraCorrecta,
    }));

    return {
      textoVoz: `¿Con qué letra empieza ${entrada.palabra}?`,
      preguntaHtml: `<div class="emoji-grande">${entrada.emoji}</div>`,
      opciones,
    };
  }

  JI.motorOpciones.crear({
    idJuego: "caza-letras",
    titulo: "Caza-Letras",
    textoNiveles: "Elegí un nivel para cazar letras.",
    rondasPorNivel: { facil: 6, medio: 8, dificil: 8 },
    generarRonda,
  });
})();
