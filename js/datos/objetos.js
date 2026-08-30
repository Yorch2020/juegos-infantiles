(function () {
  const objetos = ["🐞", "🍓", "⭐", "🐟", "🎈", "🍄", "🦋", "🌸", "🐝", "🍌", "🚗", "🐢"];
  const frutas = ["🍎", "🍌", "🍇", "🍊", "🍓", "🍉"];

  const categorias = [
    { nombre: "frutas", items: ["🍎", "🍌", "🍇", "🍊", "🍓", "🍉"] },
    { nombre: "animales", items: ["🐶", "🐱", "🐰", "🐻", "🦁", "🐸"] },
    { nombre: "vehiculos", items: ["🚗", "🚕", "🚌", "🚓", "🚑", "🚚"] },
    { nombre: "ropa", items: ["👕", "👖", "👗", "🧦", "👟", "🧥"] },
  ];

  window.JI = window.JI || {};
  window.JI.datos = window.JI.datos || {};
  window.JI.datos.objetos = objetos;
  window.JI.datos.frutas = frutas;
  window.JI.datos.categorias = categorias;
})();
