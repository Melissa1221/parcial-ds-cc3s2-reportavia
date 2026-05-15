const db = require('../config/db');

class IncidenciasRepository {
  constructor() {
    this.tabla = db.table('incidencias');
  }

  findAll() {
    return Array.from(this.tabla.values());
  }

  findFiltered({ categoria, estado } = {}) {
    let res = this.findAll();
    if (categoria) res = res.filter(i => i.categoria === categoria);
    if (estado)    res = res.filter(i => i.estado === estado);
    return res;
  }

  findById(id) {
    return this.tabla.get(Number(id)) || null;
  }

  create({ categoria, descripcion, direccion, prioridad, ciudadanoId, adjuntos }) {
    const id = db.nextId('incidencias');
    const incidencia = {
      id,
      categoria,
      descripcion,
      direccion,
      prioridad,
      ciudadanoId: ciudadanoId || null,
      adjuntos: adjuntos || [],
      estado: 'pendiente',
      creado: new Date().toISOString(),
      resuelto: null,
    };
    this.tabla.set(id, incidencia);
    return incidencia;
  }

  update(id, datos) {
    const actual = this.findById(id);
    if (!actual) return null;
    const actualizado = { ...actual, ...datos, id: actual.id };
    this.tabla.set(actual.id, actualizado);
    return actualizado;
  }

  agregarAdjuntos(id, adjuntos) {
    const actual = this.findById(id);
    if (!actual) return null;
    actual.adjuntos = [...(actual.adjuntos || []), ...adjuntos];
    this.tabla.set(actual.id, actual);
    return actual;
  }

  delete(id) {
    return this.tabla.delete(Number(id));
  }
}

module.exports = IncidenciasRepository;
