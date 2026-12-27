(function () {
  const PRODUCTOS = [
    { nombre: "manzana", emoji: "🍎" },
    { nombre: "pelota", emoji: "⚽" },
    { nombre: "galleta", emoji: "🍪" },
    { nombre: "jugo", emoji: "🧃" },
    { nombre: "helado", emoji: "🍦" },
    { nombre: "flor", emoji: "🌷" },
    { nombre: "libro", emoji: "📘" },
    { nombre: "cometa", emoji: "🪁" },
  ];

  function generarRonda(nivel) {
    const maximo = { facil: 5, medio: 10, dificil: 20 }[nivel];
    const precioA = JI.aleatorio.entero(1, Math.floor(maximo / 2));
    const precioB = JI.aleatorio.entero(1, maximo - precioA);
    const [productoA, productoB] = JI.aleatorio.elegirSinRepetir(PRODUCTOS, 2);
    const total = precioA + precioB;
    const productosHtml = `
      <div class="productos-tiendita">
        <div class="producto-tiendita">
          <span class="emoji-producto">${productoA.emoji}</span>
          <span>${productoA.nombre}</span>
          <strong>${precioA} 🪙</strong>
        </div>
        <span class="suma-tiendita" aria-hidden="true">+</span>
        <div class="producto-tiendita">
          <span class="emoji-producto">${productoB.emoji}</span>
          <span>${productoB.nombre}</span>
          <strong>${precioB} 🪙</strong>
        </div>
      </div>`;
    const valores = [];
    for (let numero = 0; numero <= maximo; numero++) valores.push(numero);

    return {
      textoVoz: "Mira los precios. ¿Cuántas monedas necesitas para comprar los dos productos?",
      preguntaHtml: `<div class="pregunta-tiendita">${productosHtml}<p>¿Cuántas monedas necesitas para comprar los dos productos?</p></div>`,
      opciones: JI.aleatorio.opciones(total, valores, 3).map((valor) => ({
        html: `${valor} 🪙`,
        correcta: valor === total,
      })),
    };
  }

  JI.motorOpciones.crear({
    idJuego: "la-tiendita",
    titulo: "La Tiendita",
    textoNiveles: "¡Vamos de compras! Elegí un nivel.",
    rondasPorNivel: { facil: 6, medio: 8, dificil: 8 },
    generarRonda,
  });
})();
