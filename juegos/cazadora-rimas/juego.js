(function () {
  const EMOJIS_PALABRAS = {
    gato: "🐱",
    pato: "🦆",
    luna: "🌙",
    flor: "🌷",
    queso: "🧀",
    mesa: "🪑",
    fresa: "🍓",
    sol: "☀️",
    ratón: "🐭",
    camión: "🚚",
    caracol: "🐌",
    cuna: "🛏️",
    estrella: "⭐",
    botella: "🍼",
    beso: "😘",
    tambor: "🥁",
    conejo: "🐰",
    espejo: "🪞",
  };

  const PALABRAS = [
    { palabra: "gato", emoji: "🐱", rima: { palabra: "pato", emoji: "🦆" }, distractores: ["luna", "flor", "queso"] },
    { palabra: "mesa", emoji: "🪑", rima: { palabra: "fresa", emoji: "🍓" }, distractores: ["gato", "luna", "sol"] },
    { palabra: "ratón", emoji: "🐭", rima: { palabra: "camión", emoji: "🚚" }, distractores: ["mesa", "flor", "gato"] },
    { palabra: "luna", emoji: "🌙", rima: { palabra: "cuna", emoji: "🛏️" }, distractores: ["queso", "caracol", "mesa"] },
    { palabra: "estrella", emoji: "⭐", rima: { palabra: "botella", emoji: "🍼" }, distractores: ["gato", "sol", "ratón"] },
    { palabra: "caracol", emoji: "🐌", rima: { palabra: "sol", emoji: "☀️" }, distractores: ["luna", "mesa", "queso"] },
    { palabra: "queso", emoji: "🧀", rima: { palabra: "beso", emoji: "😘" }, distractores: ["flor", "gato", "sol"] },
    { palabra: "flor", emoji: "🌷", rima: { palabra: "tambor", emoji: "🥁" }, distractores: ["mesa", "luna", "gato"] },
    { palabra: "conejo", emoji: "🐰", rima: { palabra: "espejo", emoji: "🪞" }, distractores: ["ratón", "queso", "flor"] },
  ];

  function generarRonda(nivel) {
    const objetivo = JI.aleatorio.elegirSinRepetir(PALABRAS, 1)[0];
    const cantidadOpciones = nivel === "facil" ? 3 : 4;
    const distractores = JI.aleatorio.elegirSinRepetir(
      objetivo.distractores.map((palabra) => ({ palabra, emoji: EMOJIS_PALABRAS[palabra] })),
      cantidadOpciones - 1
    );
    const opciones = JI.aleatorio.barajar([
      { ...objetivo.rima, correcta: true },
      ...distractores.map((opcion) => ({ ...opcion, correcta: false })),
    ]);

    return {
      textoVoz: `¿Qué palabra rima con ${objetivo.palabra}?`,
      preguntaHtml: `
        <div class="objetivo-rima">
          <span>${objetivo.emoji}</span>
          <strong>${objetivo.palabra}</strong>
        </div>
        <p class="instruccion-rima">¿Qué palabra rima con ${objetivo.palabra}?</p>`,
      opciones: opciones.map((opcion) => ({
        html: `<span class="emoji-rima">${opcion.emoji}</span><span>${opcion.palabra}</span>`,
        correcta: opcion.correcta,
      })),
      claseOpcion: "opcion-rima",
    };
  }

  JI.motorOpciones.crear({
    idJuego: "cazadora-rimas",
    titulo: "Cazadora de Rimas",
    textoNiveles: "Escuchá las palabras y encuentra las que riman.",
    rondasPorNivel: { facil: 6, medio: 8, dificil: 8 },
    generarRonda,
  });
})();
