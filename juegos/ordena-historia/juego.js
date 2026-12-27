(function () {
  const HISTORIAS = {
    facil: [
      [
        { emoji: "🌱", texto: "Lola planta una semilla." },
        { emoji: "💧", texto: "Lola riega la tierra." },
        { emoji: "🌷", texto: "¡Crece una flor!" },
      ],
      [
        { emoji: "☁️", texto: "Aparecen nubes." },
        { emoji: "🌧️", texto: "Empieza a llover." },
        { emoji: "🌈", texto: "Sale un arcoíris." },
      ],
      [
        { emoji: "🥣", texto: "Mezclan la masa." },
        { emoji: "🍪", texto: "Hornean las galletas." },
        { emoji: "😋", texto: "¡A comer!" },
      ],
      [
        { emoji: "🎈", texto: "Inflan un globo." },
        { emoji: "🎀", texto: "Le ponen un lazo." },
        { emoji: "🎉", texto: "¡Empieza la fiesta!" },
      ],
      [
        { emoji: "🍞", texto: "Toman dos panes." },
        { emoji: "🧀", texto: "Ponen queso en el pan." },
        { emoji: "🥪", texto: "¡El sándwich está listo!" },
      ],
      [
        { emoji: "🐶", texto: "Toby encuentra una pelota." },
        { emoji: "⚽", texto: "Toby juega con ella." },
        { emoji: "😴", texto: "Toby se queda dormido." },
      ],
    ],
    medio: [
      [
        { emoji: "🧺", texto: "Mía prepara una canasta." },
        { emoji: "🍎", texto: "Guarda fruta en la canasta." },
        { emoji: "🌳", texto: "Va al parque." },
        { emoji: "🧺", texto: "Disfruta su merienda." },
      ],
      [
        { emoji: "🍋", texto: "Cortan los limones." },
        { emoji: "🍋‍🟩", texto: "Exprimen el jugo." },
        { emoji: "🥤", texto: "Agregan agua y azúcar." },
        { emoji: "😋", texto: "Toman limonada." },
      ],
      [
        { emoji: "🧣", texto: "Salen a jugar con nieve." },
        { emoji: "⛄", texto: "Hacen una bola grande." },
        { emoji: "🥕", texto: "Le ponen una nariz." },
        { emoji: "☃️", texto: "¡El muñeco está listo!" },
      ],
      [
        { emoji: "🪴", texto: "Buscan una maceta." },
        { emoji: "🪨", texto: "Ponen piedritas al fondo." },
        { emoji: "🌱", texto: "Agregan tierra y una planta." },
        { emoji: "💧", texto: "La riegan con cuidado." },
      ],
      [
        { emoji: "🧩", texto: "Sacan las piezas del rompecabezas." },
        { emoji: "🔎", texto: "Buscan las piezas de las esquinas." },
        { emoji: "🖼️", texto: "Arman el borde." },
        { emoji: "🎉", texto: "¡Terminan el rompecabezas!" },
      ],
      [
        { emoji: "📮", texto: "Escriben una carta." },
        { emoji: "✉️", texto: "La meten en un sobre." },
        { emoji: "📫", texto: "La dejan en el buzón." },
        { emoji: "📬", texto: "La carta llega a su destino." },
      ],
    ],
    dificil: [
      [
        { emoji: "🦋", texto: "La oruga sale del huevo." },
        { emoji: "🍃", texto: "La oruga come muchas hojas." },
        { emoji: "🛌", texto: "La oruga descansa en su capullo." },
        { emoji: "🦋", texto: "¡Sale una mariposa!" },
      ],
      [
        { emoji: "🐣", texto: "El pollito rompe el cascarón." },
        { emoji: "🐥", texto: "Su mamá lo abriga." },
        { emoji: "🌾", texto: "El pollito busca comida." },
        { emoji: "🐔", texto: "Crece y explora el corral." },
      ],
      [
        { emoji: "📚", texto: "Eligen un cuento." },
        { emoji: "🛋️", texto: "Se sientan juntos." },
        { emoji: "📖", texto: "Leen la historia." },
        { emoji: "🌙", texto: "Se van a dormir felices." },
      ],
      [
        { emoji: "🪥", texto: "Ponen pasta en el cepillo." },
        { emoji: "🦷", texto: "Cepillan sus dientes." },
        { emoji: "🚿", texto: "Enjuagan la boca." },
        { emoji: "😁", texto: "¡Sonríen con dientes limpios!" },
      ],
      [
        { emoji: "🪁", texto: "Preparan una cometa." },
        { emoji: "🧵", texto: "Desenrollan el hilo." },
        { emoji: "🏃", texto: "Corren contra el viento." },
        { emoji: "🪁", texto: "La cometa vuela alto." },
      ],
      [
        { emoji: "🧼", texto: "Se ensucian las manos jugando." },
        { emoji: "🚰", texto: "Abren el grifo." },
        { emoji: "🫧", texto: "Se lavan con agua y jabón." },
        { emoji: "🧻", texto: "Se secan las manos." },
      ],
    ],
  };

  const ID_JUEGO = "ordena-historia";
  const URL_INICIO = "../../index.html";
  const RONDAS_POR_NIVEL = { facil: 4, medio: 5, dificil: 6 };
  const raiz = document.getElementById("juego");
  let textoInstruccion = "Elegí un nivel para jugar.";
  let estado = null;

  const cabecera = JI.ui.crearCabecera({
    titulo: "Ordena la Historia",
    onInicio: () => (window.location.href = URL_INICIO),
    textoInstruccion: () => textoInstruccion,
  });
  raiz.appendChild(cabecera);

  const zona = document.createElement("div");
  zona.className = "zona-pantallas";
  raiz.appendChild(zona);

  function mostrarNiveles() {
    textoInstruccion = "Elegí un nivel para jugar.";
    zona.innerHTML = "";
    const pantalla = document.createElement("div");
    pantalla.className = "pantalla";
    pantalla.appendChild(
      JI.ui.crearSelectorNiveles({
        estrellasPorNivel: JI.progreso.estrellasPorNivel(ID_JUEGO),
        onElegir: iniciarNivel,
      })
    );
    zona.appendChild(pantalla);
    JI.audio.hablar(textoInstruccion);
  }

  function iniciarNivel(nivel) {
    estado = {
      nivel,
      ronda: 0,
      totalRondas: RONDAS_POR_NIVEL[nivel],
      errores: 0,
      historias: JI.aleatorio.elegirSinRepetir(HISTORIAS[nivel], RONDAS_POR_NIVEL[nivel]),
    };
    siguienteRonda();
  }

  function siguienteRonda() {
    if (estado.ronda >= estado.totalRondas) return terminarNivel();

    const historia = estado.historias[estado.ronda];
    const escenas = JI.aleatorio.barajar(historia.map((escena, indice) => ({ ...escena, indice })));
    const seleccionadas = [];
    let ordenIncorrecto = false;
    textoInstruccion = "Ordena las escenas para contar la historia desde el principio.";

    zona.innerHTML = "";
    const pantalla = document.createElement("div");
    pantalla.className = "pantalla pantalla-historia";

    const progreso = document.createElement("div");
    progreso.className = "progreso-historia";
    progreso.textContent = `Historia ${estado.ronda + 1} de ${estado.totalRondas}`;
    pantalla.appendChild(progreso);

    const instruccion = document.createElement("p");
    instruccion.className = "instruccion-historia";
    instruccion.textContent = textoInstruccion;
    pantalla.appendChild(instruccion);

    const opciones = document.createElement("div");
    opciones.className = "escenas-historia";
    const espacios = document.createElement("div");
    espacios.className = "orden-historia";
    const estadoEl = document.createElement("p");
    estadoEl.className = "estado-historia";

    function actualizarOrden() {
      espacios.innerHTML = "";
      for (let indice = 0; indice < historia.length; indice++) {
        const espacio = document.createElement("div");
        espacio.className = "espacio-historia";
        const escena = seleccionadas[indice];
        espacio.textContent = escena
          ? `${indice + 1}. ${escena.emoji} ${escena.texto}`
          : `${indice + 1}. ?`;
        espacios.appendChild(espacio);
      }
      opciones.querySelectorAll("button").forEach((boton) => {
        boton.disabled = seleccionadas.some((escena) => escena.indice === Number(boton.dataset.indice));
      });
      estadoEl.textContent = `${seleccionadas.length} de ${historia.length} escenas elegidas`;
      revisar.disabled = seleccionadas.length !== historia.length || ordenIncorrecto;
    }

    escenas.forEach((escena) => {
      const boton = document.createElement("button");
      boton.className = "escena-historia";
      boton.dataset.indice = String(escena.indice);
      const emoji = document.createElement("span");
      emoji.className = "emoji-escena";
      emoji.textContent = escena.emoji;
      const texto = document.createElement("span");
      texto.textContent = escena.texto;
      boton.append(emoji, texto);
      boton.addEventListener("click", () => {
        if (boton.disabled || seleccionadas.length >= historia.length) return;
        seleccionadas.push(escena);
        actualizarOrden();
      });
      opciones.appendChild(boton);
    });

    const acciones = document.createElement("div");
    acciones.className = "acciones-historia";
    const borrar = document.createElement("button");
    borrar.className = "boton-historia";
    borrar.type = "button";
    borrar.textContent = "↩️ Borrar y empezar";
    borrar.addEventListener("click", () => {
      seleccionadas.length = 0;
      ordenIncorrecto = false;
      estadoEl.textContent = "";
      actualizarOrden();
    });

    const revisar = document.createElement("button");
    revisar.className = "boton-historia";
    revisar.type = "button";
    revisar.textContent = "✅ Revisar";
    revisar.disabled = true;
    revisar.addEventListener("click", () => {
      if (seleccionadas.length !== historia.length) return;
      if (seleccionadas.every((escena, indice) => escena.indice === indice)) {
        opciones.querySelectorAll("button").forEach((boton) => (boton.disabled = true));
        revisar.disabled = true;
        borrar.disabled = true;
        JI.audio.sonidoAcierto();
        JI.ui.destello("✅");
        estado.ronda++;
        setTimeout(siguienteRonda, 700);
      } else {
        estado.errores++;
        ordenIncorrecto = true;
        revisar.disabled = true;
        JI.audio.sonidoError();
        estadoEl.textContent = "¡Casi! Puedes borrar y probar otro orden.";
      }
    });
    acciones.append(borrar, revisar);

    pantalla.append(opciones, espacios, estadoEl, acciones);
    zona.appendChild(pantalla);
    actualizarOrden();
    JI.audio.hablar(textoInstruccion);
  }

  function terminarNivel() {
    const estrellas =
      estado.errores === 0 ? 3 : estado.errores <= estado.totalRondas ? 2 : 1;
    JI.progreso.guardarEstrellas(ID_JUEGO, estado.nivel, estrellas);
    JI.audio.sonidoFinal();
    textoInstruccion = "¡Muy bien! Terminaste el juego.";
    zona.innerHTML = "";
    zona.appendChild(
      JI.ui.crearPantallaFinal({
        estrellas,
        onJugarOtraVez: mostrarNiveles,
        onInicio: () => (window.location.href = URL_INICIO),
      })
    );
    JI.audio.hablar(textoInstruccion);
  }

  mostrarNiveles();
})();
