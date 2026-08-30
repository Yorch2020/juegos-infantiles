(function () {
  const RANGOS = { facil: [1, 20], medio: [1, 35], dificil: [1, 50] };
  const CANTIDAD_OPCIONES = { facil: 3, medio: 4, dificil: 4 };

  // Favorece las decenas exactas (10, 20, 30...) y los números "raros" del
  // 11 al 15, que es justo lo que más cuesta memorizar a esta edad.
  function elegirNumero(min, max) {
    const pool = [];
    for (let n = min; n <= max; n++) {
      let peso = 1;
      if (n % 10 === 0) peso = 4;
      else if (n >= 11 && n <= 15) peso = 3;
      for (let i = 0; i < peso; i++) pool.push(n);
    }
    return JI.aleatorio.elegirSinRepetir(pool, 1)[0];
  }

  function grupoDecenasHtml(filas, resto) {
    let html = '<div class="grupo-decenas">';
    for (let f = 0; f < filas; f++) {
      html += '<div class="fila-decena">' + '<span class="punto-decena"></span>'.repeat(10) + "</div>";
    }
    if (resto > 0) {
      html += '<div class="fila-decena fila-resto">' + '<span class="punto-decena"></span>'.repeat(resto) + "</div>";
    }
    html += "</div>";
    return html;
  }

  // El mensaje se adapta a lo que el niño realmente ve: si no hay ningún
  // grupo de diez completo, no tiene sentido pedirle que los cuente.
  function instruccionPara(filas, resto) {
    if (filas === 0) return "Contá los puntos y tocá el número correcto.";
    if (resto === 0) return "Contá los grupos de diez y tocá el número correcto.";
    return "Contá los grupos de diez y los puntos que sobran, y tocá el número correcto.";
  }

  function generarRonda(nivel) {
    const [min, max] = RANGOS[nivel];
    const numero = elegirNumero(min, max);
    const filas = Math.floor(numero / 10);
    const resto = numero % 10;
    const rango = [];
    for (let n = min; n <= max; n++) rango.push(n);
    const valores = JI.aleatorio.opciones(numero, rango, CANTIDAD_OPCIONES[nivel]);

    return {
      textoVoz: instruccionPara(filas, resto),
      preguntaHtml: grupoDecenasHtml(filas, resto),
      opciones: valores.map((v) => ({ html: String(v), correcta: v === numero })),
    };
  }

  JI.motorOpciones.crear({
    idJuego: "numeros-hasta-50",
    titulo: "Números hasta 50",
    textoNiveles: "Elegí un nivel para jugar con los números.",
    rondasPorNivel: { facil: 6, medio: 8, dificil: 8 },
    generarRonda,
  });
})();
