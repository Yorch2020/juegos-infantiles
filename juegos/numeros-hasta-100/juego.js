(function () {
  const RANGOS = { facil: 30, medio: 60, dificil: 100 };
  const CANTIDAD_OPCIONES = { facil: 3, medio: 4, dificil: 4 };
  const PASOS_SECUENCIA = { facil: [1], medio: [1, 2, 5], dificil: [1, 2, 5, 10] };
  const TIPOS_RETO = ["representacion", "escuchar", "secuencia", "vecino", "comparar"];
  const NOMBRES_0_29 = [
    "cero", "uno", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve",
    "diez", "once", "doce", "trece", "catorce", "quince", "dieciséis", "diecisiete",
    "dieciocho", "diecinueve", "veinte", "veintiuno", "veintidós", "veintitrés",
    "veinticuatro", "veinticinco", "veintiséis", "veintisiete", "veintiocho", "veintinueve",
  ];
  const NOMBRES_UNIDADES = ["", "uno", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve"];
  const NOMBRES_DECENAS = ["", "", "", "treinta", "cuarenta", "cincuenta", "sesenta", "setenta", "ochenta", "noventa"];

  let nivelSecuencia = null;
  let retosPendientes = [];
  let ultimoReto = null;

  function siguienteTipoReto(nivel) {
    if (nivel !== nivelSecuencia) {
      nivelSecuencia = nivel;
      retosPendientes = [];
      ultimoReto = null;
    }

    if (retosPendientes.length === 0) {
      retosPendientes = JI.aleatorio.barajar(TIPOS_RETO);
      const ultimoIndice = retosPendientes.length - 1;
      if (retosPendientes[ultimoIndice] === ultimoReto) {
        [retosPendientes[ultimoIndice], retosPendientes[ultimoIndice - 1]] = [
          retosPendientes[ultimoIndice - 1],
          retosPendientes[ultimoIndice],
        ];
      }
    }

    ultimoReto = retosPendientes.pop();
    return ultimoReto;
  }

  function nombreNumero(numero) {
    if (numero < 30) return NOMBRES_0_29[numero];
    if (numero === 100) return "cien";
    const decena = Math.floor(numero / 10);
    const unidad = numero % 10;
    return unidad === 0 ? NOMBRES_DECENAS[decena] : `${NOMBRES_DECENAS[decena]} y ${NOMBRES_UNIDADES[unidad]}`;
  }

  function opcionesPara(respuesta, maximo, cantidad) {
    const rango = [];
    for (let numero = 1; numero <= maximo; numero++) rango.push(numero);
    return JI.aleatorio.opciones(respuesta, rango, cantidad).map((numero) => ({
      html: String(numero),
      correcta: numero === respuesta,
    }));
  }

  function htmlRepresentacion(numero) {
    const decenas = Math.floor(numero / 10);
    const unidades = numero % 10;
    const barras = Array.from({ length: decenas }, () =>
      `<span class="barra-decena">${'<span class="punto-decena"></span>'.repeat(10)}</span>`
    ).join("");
    const puntos = '<span class="punto-unidad"></span>'.repeat(unidades);

    return `<div class="representacion-decimal" role="img" aria-label="${decenas} grupos de diez y ${unidades} unidades">
      <div class="barras-decena">${barras}</div>
      <div class="puntos-unidad">${puntos}</div>
    </div>`;
  }

  function generarRepresentacion(maximo, cantidad) {
    const numero = JI.aleatorio.entero(1, maximo);
    return {
      textoVoz: "Contá los grupos de diez y las unidades. ¿Qué número es?",
      preguntaHtml: `<div class="reto-representacion"><div class="rotulo-reto">¿Qué número es?</div>${htmlRepresentacion(numero)}</div>`,
      opciones: opcionesPara(numero, maximo, cantidad),
    };
  }

  function generarEscucha(maximo, cantidad) {
    const numero = JI.aleatorio.entero(1, maximo);
    return {
      textoVoz: `Escuchá el número ${nombreNumero(numero)} y tocá la cifra correcta.`,
      preguntaHtml: '<div class="pista-auditiva" aria-hidden="true">🔊</div>',
      opciones: opcionesPara(numero, maximo, cantidad),
    };
  }

  function generarSecuencia(nivel, maximo, cantidad) {
    const paso = JI.aleatorio.elegirSinRepetir(PASOS_SECUENCIA[nivel], 1)[0];
    const inicio = JI.aleatorio.entero(1, maximo - paso * 3);
    const secuencia = Array.from({ length: 4 }, (_, indice) => inicio + paso * indice);
    const indiceFaltante = JI.aleatorio.entero(1, secuencia.length - 1);
    const respuesta = secuencia[indiceFaltante];
    const secuenciaHtml = secuencia.map((numero, indice) => {
      const clase = indice === indiceFaltante ? "numero-secuencia numero-faltante" : "numero-secuencia";
      return `<span class="${clase}">${indice === indiceFaltante ? "?" : numero}</span>`;
    }).join("");

    return {
      textoVoz: "Mirá la secuencia. ¿Qué número falta?",
      preguntaHtml: `<div class="reto-secuencia"><div class="rotulo-reto">¿Qué número falta?</div><div class="fila-secuencia">${secuenciaHtml}</div></div>`,
      opciones: opcionesPara(respuesta, maximo, cantidad),
    };
  }

  function generarVecino(maximo, cantidad) {
    const numero = JI.aleatorio.entero(1, maximo);
    const buscarSiguiente = numero === 1 || (numero < maximo && Math.random() < 0.5);
    const respuesta = buscarSiguiente ? numero + 1 : numero - 1;
    const relacion = buscarSiguiente ? "después" : "antes";

    return {
      textoVoz: `¿Qué número viene ${relacion} del ${numero}?`,
      preguntaHtml: `<div class="reto-vecino"><span>${numero}</span><span class="flecha-vecino">${buscarSiguiente ? "➡️" : "⬅️"}</span><span>?</span></div>`,
      opciones: opcionesPara(respuesta, maximo, cantidad),
    };
  }

  function generarComparacion(maximo) {
    const primero = JI.aleatorio.entero(1, maximo);
    let segundo = JI.aleatorio.entero(1, maximo);
    while (segundo === primero) segundo = JI.aleatorio.entero(1, maximo);
    const mayor = Math.max(primero, segundo);

    return {
      textoVoz: "Tocá el número mayor.",
      preguntaHtml: '<div class="rotulo-reto">¿Cuál es mayor?</div>',
      claseOpcion: "opcion-comparacion",
      opciones: JI.aleatorio.barajar([primero, segundo]).map((numero) => ({
        html: String(numero),
        correcta: numero === mayor,
      })),
    };
  }

  function generarRonda(nivel) {
    const maximo = RANGOS[nivel];
    const cantidad = CANTIDAD_OPCIONES[nivel];
    const tipo = siguienteTipoReto(nivel);

    if (tipo === "representacion") return generarRepresentacion(maximo, cantidad);
    if (tipo === "escuchar") return generarEscucha(maximo, cantidad);
    if (tipo === "secuencia") return generarSecuencia(nivel, maximo, cantidad);
    if (tipo === "vecino") return generarVecino(maximo, cantidad);
    return generarComparacion(maximo);
  }

  JI.motorOpciones.crear({
    idJuego: "numeros-hasta-100",
    titulo: "Misión 100",
    textoNiveles: "Elegí un nivel para explorar los números.",
    rondasPorNivel: { facil: 6, medio: 8, dificil: 8 },
    generarRonda,
    calcularEstrellas: () => 3,
  });
})();