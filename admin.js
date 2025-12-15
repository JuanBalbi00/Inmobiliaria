// ===============================
//   ADMIN - SISTEMA UNIFICADO
// ===============================

// ----- Cargar datos desde LocalStorage o desde data.js -----
let db = JSON.parse(localStorage.getItem("inmobiliariaDB")) || {
  barrios: [],
  lotes: []
};

// Si no hay nada guardado, usar data.js
if (db.barrios.length === 0) db.barrios = barrios;
if (db.lotes.length === 0) db.lotes = lotes;

guardarDB();

// ===================== GUARDAR =====================
function guardarDB() {
  localStorage.setItem("inmobiliariaDB", JSON.stringify(db));
}

// ===================== AGREGAR BARRIO =====================
function agregarBarrio() {
  const nombre = document.getElementById("b-nombre").value;
  const mapa = document.getElementById("b-imagen").value;

  if (!nombre || !mapa) {
    alert("Completa todos los campos");
    return;
  }

  const nuevo = {
    id: Date.now(),
    nombre,
    mapa,
    descripcion: ""
  };

  db.barrios.push(nuevo);
  guardarDB();
  actualizarListaBarrios();
  cargarSelectorBarrios();

  document.getElementById("b-nombre").value = "";
  document.getElementById("b-imagen").value = "";
}

// ===================== AGREGAR LOTE =====================
function agregarLote() {
  const barrioId = Number(document.getElementById("l-barrio").value);
  const numero = document.getElementById("l-numero").value;
  const superficie = document.getElementById("l-superficie").value;
  const estado = document.getElementById("l-estado").value;

  if (!barrioId || !numero || !superficie) {
    alert("Debes completar todos los campos");
    return;
  }

  const nuevo = {
    id: Date.now(),
    barrioId,
    numero,
    superficie,
    estado
  };

  db.lotes.push(nuevo);
  guardarDB();
  actualizarListaLotes();

  document.getElementById("l-numero").value = "";
  document.getElementById("l-superficie").value = "";
}

// ===================== ELIMINAR =====================
function eliminarBarrio(id) {
  if (!confirm("¿Eliminar este barrio?")) return;

  db.barrios = db.barrios.filter(b => b.id !== id);
  db.lotes = db.lotes.filter(l => l.barrioId !== id);

  guardarDB();
  actualizarTodo();
}

function eliminarLote(id) {
  db.lotes = db.lotes.filter(l => l.id !== id);
  guardarDB();
  actualizarListaLotes();
}

// ===================== ACTUALIZAR LISTAS =====================
function actualizarListaBarrios() {
  const cont = document.getElementById("lista-barrios");
  cont.innerHTML = "";

  db.barrios.forEach(b => {
    cont.innerHTML += `
      <div class="lista-item">
        <strong>${b.nombre}</strong><br>
        <button onclick="eliminarBarrio(${b.id})">Eliminar</button>
      </div>
    `;
  });
}

function actualizarListaLotes() {
  const cont = document.getElementById("lista-lotes");
  cont.innerHTML = "";

  db.lotes.forEach(l => {
    const barrio = db.barrios.find(b => b.id === l.barrioId);

    cont.innerHTML += `
      <div class="lista-item">
        <strong>Lote ${l.numero}</strong> — ${barrio ? barrio.nombre : "(Barrio eliminado)"}<br>
        ${l.superficie} m² — ${l.estado}<br>
        <button onclick="eliminarLote(${l.id})">Eliminar</button>
      </div>
    `;
  });
}

// ===================== SELECTOR =====================
function cargarSelectorBarrios() {
  const sel = document.getElementById("l-barrio");
  sel.innerHTML = "";

  db.barrios.forEach(b => {
    sel.innerHTML += `<option value="${b.id}">${b.nombre}</option>`;
  });
}

// ===================== ACTUALIZAR TODO =====================
function actualizarTodo() {
  actualizarListaBarrios();
  actualizarListaLotes();
  cargarSelectorBarrios();
}

window.onload = actualizarTodo;
