(function () {
  const JUEGOS = [
    { id: "memoria-pares", nombre: "Memoria de Pares", icono: "🃏", area: "logica", disponible: true },
    { id: "contar-bichitos", nombre: "Contar Bichitos", icono: "🐞", area: "matematica", disponible: false },
    { id: "sumas-frutas", nombre: "Sumas con Frutas", icono: "🍎", area: "matematica", disponible: false },
    { id: "mas-o-menos", nombre: "¿Cuál tiene más?", icono: "⚖️", area: "matematica", disponible: false },
    { id: "domino-numeros", nombre: "Dominó de Números", icono: "🀱", area: "matematica", disponible: false },
    { id: "caza-letras", nombre: "Caza-Letras", icono: "🔤", area: "lenguaje", disponible: false },
    { id: "forma-la-palabra", nombre: "Forma la Palabra", icono: "🧩", area: "lenguaje", disponible: false },
    { id: "silabas", nombre: "Sílabas", icono: "📖", area: "lenguaje", disponible: false },
    { id: "secuencia-colores", nombre: "Secuencia de Colores", icono: "🌈", area: "logica", disponible: false },
    { id: "el-intruso", nombre: "El Intruso", icono: "🔍", area: "logica", disponible: false },
    { id: "completa-patron", nombre: "Completa el Patrón", icono: "🔷", area: "logica", disponible: false },
    { id: "empareja-sombras", nombre: "Empareja Sombras", icono: "🌑", area: "logica", disponible: false },
  ];

  const COLOR_AREA = {
    matematica: "var(--color-matematica)",
    lenguaje: "var(--color-lenguaje)",
    logica: "var(--color-logica)",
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
    document.getElementById("contador-estrellas").textContent = `⭐ ${JI.progreso.estrellasTotales()}`;
  }

  iniciar();
})();
