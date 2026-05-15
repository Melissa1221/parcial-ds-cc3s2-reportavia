const eventBus = require('../patterns/eventBus');
const { crearNotifier } = require('../patterns/notifierFactory');

const CATEGORIAS = ['bache', 'alumbrado', 'basura', 'seguridad', 'emergencia'];
const PRIORIDADES = ['baja', 'media', 'alta'];
const ESTADOS = ['pendiente', 'en_proceso', 'resuelta', 'descartada'];

function bad(msg) {
  const err = new Error(msg);
  err.statusCode = 400;
  return err;
}

function notFound(msg = 'no encontrado') {
  const err = new Error(msg);
  err.statusCode = 404;
  return err;
}

function conflict(msg) {
  const err = new Error(msg);
  err.statusCode = 409;
  return err;
}

class IncidenciasService {
  constructor(repo, notifierTipo = 'console') {
    this.repo = repo;
    this.notifier = crearNotifier(notifierTipo);
  }

  listar(filtros = {}) {
    if (filtros.estado && !ESTADOS.includes(filtros.estado)) {
      throw bad(`estado debe ser uno de: ${ESTADOS.join(', ')}`);
    }
    if (filtros.categoria && !CATEGORIAS.includes(filtros.categoria)) {
      throw bad(`categoria debe ser una de: ${CATEGORIAS.join(', ')}`);
    }
    return this.repo.findFiltered(filtros);
  }

  obtener(id) {
    const i = this.repo.findById(id);
    if (!i) throw notFound('incidencia no encontrada');
    return i;
  }

  crear(datos) {
    if (!datos.categoria || !CATEGORIAS.includes(datos.categoria)) {
      throw bad(`categoria debe ser una de: ${CATEGORIAS.join(', ')}`);
    }
    if (!datos.descripcion || datos.descripcion.trim().length < 5) {
      throw bad('descripcion debe tener al menos 5 caracteres');
    }
    if (!datos.direccion || datos.direccion.trim() === '') {
      throw bad('direccion es obligatoria');
    }
    const prioridad = datos.prioridad || 'media';
    if (!PRIORIDADES.includes(prioridad)) {
      throw bad(`prioridad debe ser: ${PRIORIDADES.join(', ')}`);
    }

    const i = this.repo.create({ ...datos, prioridad });
    eventBus.emit('incidencia:creada', i);
    this.notifier.send(
      'operador@municipalidad.gob.pe',
      `nueva incidencia #${i.id} ${i.categoria}/${i.prioridad} en ${i.direccion}`
    );
    return i;
  }

  atender(id) {
    const actual = this.repo.findById(id);
    if (!actual) throw notFound('incidencia no encontrada');
    if (actual.estado !== 'pendiente') {
      throw conflict(`solo se atiende desde "pendiente" (actual: ${actual.estado})`);
    }
    const updated = this.repo.update(id, { estado: 'en_proceso' });
    eventBus.emit('incidencia:atendida', updated);
    return updated;
  }

  resolver(id) {
    const actual = this.repo.findById(id);
    if (!actual) throw notFound('incidencia no encontrada');
    if (actual.estado === 'resuelta') {
      throw conflict('ya esta resuelta');
    }
    const updated = this.repo.update(id, {
      estado: 'resuelta',
      resuelto: new Date().toISOString(),
    });
    eventBus.emit('incidencia:resuelta', updated);
    this.notifier.send(
      'ciudadano',
      `su reporte #${updated.id} fue resuelto`
    );
    return updated;
  }

  agregarAdjuntos(id, adjuntos) {
    const i = this.repo.agregarAdjuntos(id, adjuntos);
    if (!i) throw notFound('incidencia no encontrada');
    return i;
  }

  eliminar(id) {
    if (!this.repo.delete(id)) throw notFound('incidencia no encontrada');
    eventBus.emit('incidencia:eliminada', Number(id));
  }
}

module.exports = IncidenciasService;
