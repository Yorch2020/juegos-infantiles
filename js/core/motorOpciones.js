(function () {
  function crear(config) {
    const {
      idJuego,
      titulo,
      textoNiveles = "Elegí un nivel para jugar.",
      rondasPorNivel = { facil: 6, medio: 8, dificil: 8 },
      generarRonda,
      calcularEstrellas: calcularEstrellasPersonalizado = null,
      contenedorId = "juego",
      urlInicio = "../../index.html",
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
      estado = { nivel, ronda: 0, totalRondas: rondasPorNivel[nivel], errores: 0, bloqueado: false };
      siguienteRonda();
    }

    function siguienteRonda() {
      if (estado.ronda >= estado.totalRondas) return terminarNivel();

      const ronda = generarRonda(estado.nivel);
      textoInstruccion = ronda.textoVoz;

      zona.innerHTML = "";
      const pantalla = document.createElement("div");
      pantalla.className = "pantalla";

      if (ronda.preguntaHtml) {
        const pregunta = document.createElement("div");
        pregunta.className = "pregunta-opciones";
        pregunta.innerHTML = ronda.preguntaHtml;
        pantalla.appendChild(pregunta);
      }

      const opcionesEl = document.createElement("div");
      opcionesEl.className = "opciones-respuesta";
      ronda.opciones.forEach((opcion) => {
        const boton = document.createElement("button");
        boton.className = ronda.claseOpcion ? `boton-opcion ${ronda.claseOpcion}` : "boton-opcion";
        boton.innerHTML = opcion.html;
        boton.addEventListener("click", () => manejarRespuesta(boton, opcion, opcionesEl));
        opcionesEl.appendChild(boton);
      });
      pantalla.appendChild(opcionesEl);

      zona.appendChild(pantalla);
      JI.audio.hablar(ronda.textoVoz);
    }

    function manejarRespuesta(boton, opcion, opcionesEl) {
      if (estado.bloqueado) return;
      if (opcion.correcta) {
        estado.bloqueado = true;
        boton.classList.add("acierto");
        opcionesEl.querySelectorAll("button").forEach((b) => (b.disabled = true));
        JI.audio.sonidoAcierto();
        JI.ui.destello("✅");
        estado.ronda++;
        setTimeout(() => {
          estado.bloqueado = false;
          siguienteRonda();
        }, 700);
      } else {
        estado.errores++;
        boton.disabled = true;
        boton.classList.add("error-suave");
        JI.audio.sonidoError();
        setTimeout(() => boton.classList.remove("error-suave"), 400);
      }
    }

    function calcularEstrellas() {
      if (calcularEstrellasPersonalizado) {
        return calcularEstrellasPersonalizado({
          errores: estado.errores,
          totalRondas: estado.totalRondas,
          nivel: estado.nivel,
        });
      }
      if (estado.errores === 0) return 3;
      if (estado.errores <= estado.totalRondas) return 2;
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
  window.JI.motorOpciones = { crear };
})();
