(function () {
  function crear(config) {
    const {
      idJuego,
      titulo,
      textoNiveles = "Elegí un nivel para jugar.",
      rondasPorNivel = { facil: 3, medio: 3, dificil: 3 },
      generarRonda,
      contenedorId = "juego",
      urlInicio = "../../index.html",
      claseTablero = "",
    } = config;

    const raiz = document.getElementById(contenedorId);
    let textoInstruccion = textoNiveles;

    const cabecera = JI.ui.crearCabecera({
      titulo,
      onInicio: () => (window.location.href = urlInicio),
      textoInstruccion: () => textoInstruccion,
    });
    raiz.appendChild(cabecera);

    const zona = document.createElement("div");
    zona.className = "zona-pantallas";
    raiz.appendChild(zona);

    let estado = null;

    function mostrarNiveles() {
      textoInstruccion = textoNiveles;
      zona.innerHTML = "";
      const pantalla = document.createElement("div");
      pantalla.className = "pantalla";
      pantalla.appendChild(
        JI.ui.crearSelectorNiveles({
          estrellasPorNivel: JI.progreso.estrellasPorNivel(idJuego),
          onElegir: iniciarNivel,
        })
      );
      zona.appendChild(pantalla);
      JI.audio.hablar(textoInstruccion);
    }

    function iniciarNivel(nivel) {
      estado = { nivel, ronda: 0, totalRondas: rondasPorNivel[nivel], errores: 0, totalDestinos: 0 };
      siguienteRonda();
    }

    function siguienteRonda() {
      if (estado.ronda >= estado.totalRondas) return terminarNivel();

      const ronda = generarRonda(estado.nivel);
      estado.destinosPendientes = ronda.destinos.length;
      estado.totalDestinos += ronda.destinos.length;
      textoInstruccion = ronda.textoVoz;

      zona.innerHTML = "";
      const pantalla = document.createElement("div");
      pantalla.className = "pantalla";

      if (ronda.promptHtml) {
        const prompt = document.createElement("div");
        prompt.className = "pregunta-opciones";
        prompt.innerHTML = ronda.promptHtml;
        pantalla.appendChild(prompt);
      }

      const tablero = document.createElement("div");
      tablero.className = `tablero-arrastrar ${claseTablero}`;

      const filaDestinos = document.createElement("div");
      filaDestinos.className = "fila-destinos";
      const elementosDestino = ronda.destinos.map((destino) => {
        const el = document.createElement("div");
        el.className = "destino";
        el.dataset.aceptaId = destino.aceptaId;
        el.innerHTML = destino.html || "";
        filaDestinos.appendChild(el);
        return el;
      });

      const filaPiezas = document.createElement("div");
      filaPiezas.className = "fila-piezas";
      JI.aleatorio.barajar(ronda.piezas).forEach((pieza) => {
        const el = document.createElement("button");
        el.type = "button";
        el.className = "pieza-arrastrable";
        el.dataset.id = pieza.id;
        el.innerHTML = pieza.html;
        filaPiezas.appendChild(el);

        JI.arrastrar.activar(el, elementosDestino, {
          onSoltar: (destino) => manejarSoltar(el, destino),
        });
      });

      tablero.appendChild(filaDestinos);
      tablero.appendChild(filaPiezas);
      pantalla.appendChild(tablero);
      zona.appendChild(pantalla);
      JI.audio.hablar(ronda.textoVoz);
    }

    function manejarSoltar(pieza, destino) {
      if (destino.dataset.ocupado === "true") return false;
      const valido = destino.dataset.aceptaId === pieza.dataset.id;
      if (valido) {
        destino.dataset.ocupado = "true";
        pieza.classList.add("acierto");
        JI.audio.sonidoAcierto();
        JI.ui.destello("✅");
        estado.destinosPendientes--;
        if (estado.destinosPendientes === 0) {
          estado.ronda++;
          setTimeout(siguienteRonda, 700);
        }
        return true;
      }
      estado.errores++;
      JI.audio.sonidoError();
      pieza.classList.add("error-suave");
      setTimeout(() => pieza.classList.remove("error-suave"), 400);
      return false;
    }

    function calcularEstrellas() {
      if (estado.errores === 0) return 3;
      if (estado.errores <= estado.totalDestinos) return 2;
      return 1;
    }

    function terminarNivel() {
      const estrellas = calcularEstrellas();
      JI.progreso.guardarEstrellas(idJuego, estado.nivel, estrellas);
      JI.audio.sonidoFinal();
      textoInstruccion = "¡Muy bien! Terminaste el juego.";
      zona.innerHTML = "";
      zona.appendChild(
        JI.ui.crearPantallaFinal({
          estrellas,
          onJugarOtraVez: mostrarNiveles,
          onInicio: () => (window.location.href = urlInicio),
        })
      );
      JI.audio.hablar(textoInstruccion);
    }

    mostrarNiveles();
  }

  window.JI = window.JI || {};
  window.JI.motorArrastrar = { crear };
})();
