(function () {
  function estaSuperpuesto(pieza, destino) {
    const rp = pieza.getBoundingClientRect();
    const rd = destino.getBoundingClientRect();
    const centroX = rp.left + rp.width / 2;
    const centroY = rp.top + rp.height / 2;
    return centroX >= rd.left && centroX <= rd.right && centroY >= rd.top && centroY <= rd.bottom;
  }

  // Hace que `pieza` se pueda arrastrar con dedo o mouse (Pointer Events unificado)
  // y la suelta sobre el destino con que se superponga, si lo hay.
  // onSoltar(destino) debe devolver true (encaja) o false (rebota a su lugar).
  function activar(pieza, destinos, { onSoltar }) {
    let activo = false;
    let offsetX = 0;
    let offsetY = 0;
    let origen = null;

    pieza.addEventListener("pointerdown", (evento) => {
      if (pieza.disabled) return;
      activo = true;
      pieza.setPointerCapture(evento.pointerId);
      const rect = pieza.getBoundingClientRect();
      offsetX = evento.clientX - rect.left;
      offsetY = evento.clientY - rect.top;
      origen = { left: rect.left, top: rect.top, width: rect.width, height: rect.height };
      pieza.style.position = "fixed";
      pieza.style.left = rect.left + "px";
      pieza.style.top = rect.top + "px";
      pieza.style.width = rect.width + "px";
      pieza.style.height = rect.height + "px";
      pieza.style.zIndex = 1000;
      pieza.classList.add("arrastrando");
    });

    pieza.addEventListener("pointermove", (evento) => {
      if (!activo) return;
      pieza.style.left = evento.clientX - offsetX + "px";
      pieza.style.top = evento.clientY - offsetY + "px";
    });

    function volverOrigen() {
      pieza.style.transition = "left 250ms ease, top 250ms ease";
      pieza.style.left = origen.left + "px";
      pieza.style.top = origen.top + "px";
      setTimeout(limpiarEstilos, 260);
    }

    function fijarEnDestino(destino) {
      limpiarEstilos();
      destino.appendChild(pieza);
      pieza.disabled = true;
    }

    function limpiarEstilos() {
      pieza.style.position = "";
      pieza.style.left = "";
      pieza.style.top = "";
      pieza.style.width = "";
      pieza.style.height = "";
      pieza.style.zIndex = "";
      pieza.style.transition = "";
      pieza.classList.remove("arrastrando");
    }

    function soltar(evento) {
      if (!activo) return;
      activo = false;
      const destinoObjetivo = destinos.find((d) => estaSuperpuesto(pieza, d));
      const valido = destinoObjetivo ? onSoltar(destinoObjetivo) : false;
      if (valido) fijarEnDestino(destinoObjetivo);
      else volverOrigen();
    }

    pieza.addEventListener("pointerup", soltar);
    pieza.addEventListener("pointercancel", soltar);
  }

  window.JI = window.JI || {};
  window.JI.arrastrar = { activar };
})();
