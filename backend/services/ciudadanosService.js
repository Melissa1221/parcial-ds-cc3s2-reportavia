const eventBus = require('../patterns/eventBus');

class CiudadanosService {
  constructor(repo) {
    this.repo = repo;
  }

  listar() {
    return this.repo.findAll();
  }

  crear(datos) {
    if (!datos.dni || !/^\d{8}$/.test(datos.dni)) {
      const e = new Error('dni invalido (8 digitos)');
      e.statusCode = 400;
      throw e;
    }
    if (!datos.nombre || datos.nombre.trim() === '') {
      const e = new Error('nombre obligatorio');
      e.statusCode = 400;
      throw e;
    }
    if (this.repo.findByDni(datos.dni)) {
      const e = new Error('dni ya registrado');
      e.statusCode = 409;
      throw e;
    }
    const c = this.repo.create({
      dni: datos.dni,
      nombre: datos.nombre.trim(),
      telefono: datos.telefono || '',
    });
    eventBus.emit('ciudadano:registrado', c);
    return c;
  }

  eliminar(id) {
    if (!this.repo.delete(id)) {
      const e = new Error('ciudadano no encontrado');
      e.statusCode = 404;
      throw e;
    }
  }
}

module.exports = CiudadanosService;
