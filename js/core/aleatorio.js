(function () {
  function entero(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function barajar(lista) {
    const copia = [...lista];
    for (let i = copia.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
  }

  function elegirSinRepetir(lista, cantidad) {
    return barajar(lista).slice(0, cantidad);
  }

  // Arma un mazo de opciones para juegos de elegir/arrastrar: el valor correcto
  // más distractores únicos tomados de `pool`, todo mezclado.
  function opciones(correcto, pool, cantidadTotal) {
    const candidatos = pool.filter((valor) => valor !== correcto);
    const distractores = elegirSinRepetir(candidatos, cantidadTotal - 1);
    return barajar([correcto, ...distractores]);
  }

  window.JI = window.JI || {};
  window.JI.aleatorio = { entero, barajar, elegirSinRepetir, opciones };
})();
