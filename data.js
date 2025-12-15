// =======================================
//   BASE DE DATOS POR DEFECTO (si no hay LS)
// =======================================

const barrios = JSON.parse(localStorage.getItem("barrios")) || [
  {
    id: 1,
    nombre: "Rincón Verde",
    descripcion: "Barrio cerrado ubicado en Los Cardales.",
    imagen: "mapa-rincon.jpg",   // imagen que aparece en index.html
    mapa: "mapa-rincon.jpg"      // imagen del mapa en barrio.html
  }
];

const lotes = JSON.parse(localStorage.getItem("lotes")) || [
  { id: 101, barrioId: 1, numero: "1", superficie: 620, estado: "Disponible" },
  { id: 102, barrioId: 1, numero: "2", superficie: 645, estado: "Reservado" },
  { id: 103, barrioId: 1, numero: "3", superficie: 700, estado: "Vendido" }
];
