(function () {
  let voces = [];

  function cargarVoces() {
    try {
      voces = speechSynthesis.getVoices();
    } catch (e) {
      voces = [];
    }
  }

  if ("speechSynthesis" in window) {
    speechSynthesis.onvoiceschanged = cargarVoces;
    cargarVoces();
  }

  function hablar(texto, idioma) {
    if (!("speechSynthesis" in window)) return;
    try {
      speechSynthesis.cancel();
      const lang = idioma || "es-ES";
      const mensaje = new SpeechSynthesisUtterance(texto);
      mensaje.lang = lang;
      mensaje.rate = 0.95;
      mensaje.pitch = 1.1;
      const prefijo = lang.slice(0, 2);
      const vozIdioma = voces.find((v) => v.lang && v.lang.startsWith(prefijo));
      if (vozIdioma) mensaje.voice = vozIdioma;
      speechSynthesis.speak(mensaje);
    } catch (e) {
      // Sin voz disponible: el juego sigue funcionando solo con texto e íconos.
    }
  }

  let contextoAudio = null;

  function obtenerContexto() {
    const ContextoAudio = window.AudioContext || window.webkitAudioContext;
    if (!ContextoAudio) return null;
    if (!contextoAudio) contextoAudio = new ContextoAudio();
    if (contextoAudio.state === "suspended") contextoAudio.resume();
    return contextoAudio;
  }

  function tono(frecuencias, duracion) {
    const ctx = obtenerContexto();
    if (!ctx) return;
    try {
      frecuencias.forEach((frecuencia, indice) => {
        const oscilador = ctx.createOscillator();
        const ganancia = ctx.createGain();
        oscilador.type = "sine";
        oscilador.frequency.value = frecuencia;
        const inicio = ctx.currentTime + indice * duracion;
        ganancia.gain.setValueAtTime(0.0001, inicio);
        ganancia.gain.exponentialRampToValueAtTime(0.2, inicio + 0.01);
        ganancia.gain.exponentialRampToValueAtTime(0.0001, inicio + duracion);
        oscilador.connect(ganancia).connect(ctx.destination);
        oscilador.start(inicio);
        oscilador.stop(inicio + duracion + 0.02);
      });
    } catch (e) {
      // Sin audio disponible: el juego sigue funcionando en silencio.
    }
  }

  function sonidoAcierto() {
    tono([523.25, 659.25, 783.99], 0.12);
  }

  function sonidoError() {
    tono([220, 196], 0.16);
  }

  function sonidoFinal() {
    tono([523.25, 659.25, 783.99, 1046.5], 0.14);
  }

  window.JI = window.JI || {};
  window.JI.audio = { hablar, sonidoAcierto, sonidoError, sonidoFinal, tono };
})();
