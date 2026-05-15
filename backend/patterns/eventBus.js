const { EventEmitter } = require('events');

const bus = new EventEmitter();

bus.on('incidencia:creada', (i) => {
  console.log(`[evt] creada #${i.id} ${i.categoria}/${i.prioridad}`);
});

bus.on('incidencia:atendida', (i) => {
  console.log(`[evt] atendida #${i.id}`);
});

bus.on('incidencia:resuelta', (i) => {
  console.log(`[evt] resuelta #${i.id} ${i.resuelto}`);
});

bus.on('incidencia:eliminada', (id) => {
  console.log(`[evt] eliminada #${id}`);
});

bus.on('ciudadano:registrado', (c) => {
  console.log(`[evt] ciudadano ${c.nombre} (${c.dni})`);
});

module.exports = bus;
