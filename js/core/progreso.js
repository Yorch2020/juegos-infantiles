(function () {
  const CLAVE = "juegos-progreso";
  const VERSION = 1;

  let memoriaRespaldo = null;

  function leerAlmacen() {
    try {
      const crudo = localStorage.getItem(CLAVE);
      if (crudo) return JSON.parse(crudo);
    } catch (e) {
      // localStorage no disponible (privado/bloqueado): seguimos solo en memoria.
    }
    return memoriaRespaldo || { version: VERSION, juegos: {} };
  }

  function escribirAlmacen(datos) {
    memoriaRespaldo = datos;
    try {
      localStorage.setItem(CLAVE, JSON.stringify(datos));
    } catch (e) {
      // Progreso no persiste entre sesiones, pero el juego sigue funcionando.
    }
  }

  function estrellasDeNivel(idJuego, nivel) {
    const datos = leerAlmacen();
    const juego = datos.juegos[idJuego];
    return (juego && juego[nivel]) || 0;
  }

  function estrellasPorNivel(idJuego) {
    return {
      facil: estrellasDeNivel(idJuego, "facil"),
      medio: estrellasDeNivel(idJuego, "medio"),
      dificil: estrellasDeNivel(idJuego, "dificil"),
    };
  }

  function guardarEstrellas(idJuego, nivel, estrellas) {
    const datos = leerAlmacen();
    const juego = datos.juegos[idJuego] || {};
    const actuales = juego[nivel] || 0;
    if (estrellas > actuales) {
      juego[nivel] = estrellas;
      datos.juegos[idJuego] = juego;
      escribirAlmacen(datos);
    }
  }

  // Estrellas representativas de un juego para su tarjeta en el menú: el mejor nivel jugado.
  function estrellasDe(idJuego) {
    const { facil, medio, dificil } = estrellasPorNivel(idJuego);
    return Math.max(facil, medio, dificil);
  }

  function estrellasTotales() {
    const datos = leerAlmacen();
    return Object.values(datos.juegos).reduce((suma, juego) => {
      return suma + (juego.facil || 0) + (juego.medio || 0) + (juego.dificil || 0);
    }, 0);
  }

  window.JI = window.JI || {};
  window.JI.progreso = {
    estrellasDeNivel,
    estrellasPorNivel,
    guardarEstrellas,
    estrellasDe,
    estrellasTotales,
  };
})();
