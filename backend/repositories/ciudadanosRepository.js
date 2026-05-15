const db = require('../config/db');

class CiudadanosRepository {
  constructor() {
    this.tabla = db.table('ciudadanos');
  }

  findAll() {
    return Array.from(this.tabla.values());
  }

  findById(id) {
    return this.tabla.get(Number(id)) || null;
  }

  findByDni(dni) {
    for (const c of this.tabla.values()) {
      if (c.dni === dni) return c;
    }
    return null;
  }

  create({ dni, nombre, telefono }) {
    const id = db.nextId('ciudadanos');
    const c = { id, dni, nombre, telefono, registrado: new Date().toISOString() };
    this.tabla.set(id, c);
    return c;
  }

  delete(id) {
    return this.tabla.delete(Number(id));
  }
}

module.exports = CiudadanosRepository;
