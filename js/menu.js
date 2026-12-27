(function () {
  const JUEGOS = [
    { id: "memoria-pares", nombre: "Memoria de Pares", icono: "🃏", area: "logica", disponible: true },
    { id: "contar-bichitos", nombre: "Contar Bichitos", icono: "🐞", area: "matematica", disponible: true },
    { id: "sumas-frutas", nombre: "Sumas con Frutas", icono: "🍎", area: "matematica", disponible: true },
    { id: "mas-o-menos", nombre: "¿Cuál tiene más?", icono: "⚖️", area: "matematica", disponible: true },
    { id: "domino-numeros", nombre: "Dominó de Números", icono: "🀱", area: "matematica", disponible: true },
    { id: "numeros-hasta-50", nombre: "Números hasta 50", icono: "🔢", area: "matematica", disponible: true },
    { id: "numeros-hasta-100", nombre: "Misión 100", icono: "💯", area: "matematica", disponible: true },
    { id: "la-tiendita", nombre: "La Tiendita", icono: "🛒", area: "matematica", disponible: true },
    { id: "caza-letras", nombre: "Caza-Letras", icono: "🔤", area: "lenguaje", disponible: true },
    { id: "forma-la-palabra", nombre: "Forma la Palabra", icono: "🧩", area: "lenguaje", disponible: true },
    { id: "silabas", nombre: "Sílabas", icono: "📖", area: "lenguaje", disponible: true },
    { id: "cazadora-rimas", nombre: "Cazadora de Rimas", icono: "🎤", area: "lenguaje", disponible: true },
    { id: "secuencia-colores", nombre: "Secuencia de Colores", icono: "🌈", area: "logica", disponible: true },
    { id: "el-intruso", nombre: "El Intruso", icono: "🔍", area: "logica", disponible: true },
    { id: "completa-patron", nombre: "Completa el Patrón", icono: "🔷", area: "logica", disponible: true },
    { id: "empareja-sombras", nombre: "Empareja Sombras", icono: "🌑", area: "logica", disponible: true },
    { id: "rompecabezas", nombre: "Rompecabezas 3x3", icono: "🧩", area: "logica", disponible: true },
    { id: "ordena-historia", nombre: "Ordena la Historia", icono: "📚", area: "logica", disponible: true },
    { id: "ingles-parejas", nombre: "Palabras en Inglés", icono: "🗣️", area: "ingles", disponible: true },
  ];

  const COLOR_AREA = {
    matematica: "var(--color-matematica)",
    lenguaje: "var(--color-lenguaje)",
    logica: "var(--color-logica)",
    ingles: "var(--color-ingles)",
  };

  function crearTarjeta(juego) {
    const tarjeta = document.createElement("button");
    tarjeta.className = "tarjeta-juego" + (juego.disponible ? "" : " bloqueada");
    tarjeta.style.setProperty("--area-color", COLOR_AREA[juego.area]);
    const estrellas = juego.disponible ? JI.progreso.estrellasDe(juego.id) : 0;
    tarjeta.innerHTML = `
      <div class="icono">${juego.icono}</div>
      <div class="nombre">${juego.nombre}</div>
      ${
        juego.disponible
          ? `<div class="estrellas-tarjeta">${"⭐".repeat(estrellas)}${"☆".repeat(3 - estrellas)}</div>`
          : `<div class="candado">🔒 Muy pronto</div>`
      }
    `;
    tarjeta.addEventListener("click", () => {
      if (juego.disponible) {
        window.location.href = `juegos/${juego.id}/index.html`;
      } else {
        JI.audio.hablar("Este juego estará disponible muy pronto.");
      }
    });
    return tarjeta;
  }

  function iniciar() {
    const grilla = document.getElementById("grilla-juegos");
    JUEGOS.forEach((juego) => grilla.appendChild(crearTarjeta(juego)));
    const contador = document.getElementById("contador-estrellas");
    contador.querySelector("strong").textContent = JI.progreso.estrellasTotales();

    document.querySelectorAll(".filtro").forEach((filtro) => {
      filtro.addEventListener("click", () => {
        document.querySelectorAll(".filtro").forEach((item) => item.classList.remove("activo"));
        filtro.classList.add("activo");
        const area = filtro.dataset.area;
        grilla.querySelectorAll(".tarjeta-juego").forEach((tarjeta, indice) => {
          const visible = area === "todos" || JUEGOS[indice].area === area;
          tarjeta.classList.toggle("oculta", !visible);
        });
      });
    });
  }

  iniciar();
})();
