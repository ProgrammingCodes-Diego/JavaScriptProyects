const form = document.querySelector("#tareaForm");
const contenido = document.querySelector("#contenido");
const lista = document.querySelector("#listaTareas");

// Array que almacena las tareas
const tareas = [];
let filtroActual = "todas";

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getBadgeClass(prioridad) {
  switch ((prioridad || "").toLowerCase()) {
    case "alta":
      return "bg-danger";
    case "media":
      return "bg-warning text-dark";
    case "baja":
      return "bg-success";
    default:
      return "bg-secondary";
  }
}

function getImageUrl(prioridad) {
  switch ((prioridad || "").toLowerCase()) {
    case "alta":
      return `https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmB7yn70aj7JzioSimMhGgQaze0dPuMfhjqlYpxKXMhw&s`;
    case "media":
      return `data:image/jpeg;base64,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`;
    case "baja":
      return `data:image/png;base64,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`;
    default:
      return `${baseUrl}/6c757d?text=SIN+PRIORIDAD`;
  }
}

function renderList() {
  if (!lista) return;
  lista.innerHTML = "";

  // Filtrar tareas según filtroActual
  let tareasFiltradas = tareas;
  if (filtroActual !== "todas") {
    tareasFiltradas = tareas.filter((t) => t.getPrioridad() === filtroActual);
  }

  if (tareasFiltradas.length === 0) {
    const mensaje = document.createElement("div");
    mensaje.className = "col-12";
    mensaje.innerHTML = `<p class="text-muted">${
      filtroActual === "todas"
        ? "No hay tareas aún."
        : `No hay tareas con prioridad ${filtroActual}.`
    }</p>`;
    lista.appendChild(mensaje);
    return;
  }

  tareasFiltradas.forEach((t, idx) => {
    const fechaObj = t.getFecha();
    const fechaStr =
      fechaObj instanceof Date
        ? fechaObj.toLocaleDateString()
        : String(fechaObj);

    const colDiv = document.createElement("div");
    colDiv.className = "col-12 col-sm-6 col-lg-12";

    const card = document.createElement("div");
    card.className = "card h-100";

    const img = document.createElement("img");
    img.src = getImageUrl(t.getPrioridad());
    img.className = "card-img-top";
    img.alt = `Tarea ${escapeHtml(t.getNombre())}`;
    img.style.width = "100%";
    img.style.height = "200px";
    img.style.objectFit = "cover";

    const cardBody = document.createElement("div");
    cardBody.className = "card-body";

    const cardTitle = document.createElement("h5");
    cardTitle.className = "card-title";
    cardTitle.textContent = escapeHtml(t.getNombre());

    const cardText = document.createElement("p");
    cardText.className = "card-text small";
    cardText.innerHTML = `<strong>Fecha:</strong> ${escapeHtml(
      fechaStr
    )}<br><strong>Prioridad:</strong> <span class="badge ${getBadgeClass(
      t.getPrioridad()
    )} text-capitalize">${escapeHtml(t.getPrioridad())}</span>`;

    cardBody.appendChild(cardTitle);
    cardBody.appendChild(cardText);
    card.appendChild(img);
    card.appendChild(cardBody);
    colDiv.appendChild(card);
    lista.appendChild(colDiv);
  });
}

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const nombre = document.querySelector("#nombre").value.trim();
    const fechaVal = document.querySelector("#fecha").value;
    const prioridad = document.querySelector("#prioridad").value;

    if (!nombre || !fechaVal || !prioridad) {
      contenido.innerHTML =
        '<div class="alert alert-warning">Rellena todos los campos.</div>';
      return;
    }

    const fecha = new Date(fechaVal);
    const t = new tarea(nombre, fecha, prioridad);
    tareas.push(t);

    contenido.innerHTML =
      '<div class="alert alert-success">Tarea añadida.</div>';
    renderList();
    form.reset();
  });
  // render initial empty state
  renderList();
} else {
  console.warn("Formulario `#tareaForm` no encontrado");
}

// Event listeners para los botones de filtro
document.querySelectorAll(".filtro-btn").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    filtroActual = e.target.getAttribute("data-filtro");

    // Actualizar botones: activar el seleccionado, desactivar los demás
    document.querySelectorAll(".filtro-btn").forEach((b) => {
      b.classList.remove("active");
    });
    e.target.classList.add("active");

    renderList();
  });
});

// Establecer "Todas" como activo por defecto
document
  .querySelector('.filtro-btn[data-filtro="todas"]')
  .classList.add("active");
