class tarea {
  nombre;
  fecha;
  prioridad;

  constructor(nombre, fecha, prioridad) {
    this.nombre = nombre;
    this.fecha = fecha;
    this.prioridad = prioridad;
  }
  //buenas tardes primer commit
  mostrarDatos() {
    const fechaStr =
      this.fecha instanceof Date ? this.fecha.toLocaleDateString() : this.fecha;
    return `Nombre: ${this.nombre} — Fecha: ${fechaStr} — Prioridad: ${this.prioridad}`;
  }

  getNombre() {
    return this.nombre;
  }
  getFecha() {
    return this.fecha;
  }
  getPrioridad() {
    return this.prioridad;
  }

  setNombre(nombre) {
    this.nombre = nombre;
  }
  setFecha(fecha) {
    this.fecha = fecha;
  }
  setPrioridad(prioridad) {
    this.prioridad = prioridad;
  }
}
// class `tarea` is ready to be instantiated from UI code.
