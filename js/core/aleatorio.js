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

  window.JI = window.JI || {};
  window.JI.aleatorio = { entero, barajar, elegirSinRepetir };
})();
