class Database {
  constructor() {
    if (Database._instance) return Database._instance;

    this.tables = {
      incidencias: new Map(),
      ciudadanos: new Map(),
    };

    this.nextIds = {
      incidencias: 1,
      ciudadanos: 1,
    };

    this.connected = false;
    Database._instance = this;
  }

  connect() {
    if (this.connected) return;
    this.connected = true;
    console.log('db lista (memoria)');
  }

  table(name) {
    if (!this.tables[name]) throw new Error(`tabla "${name}" no existe`);
    return this.tables[name];
  }

  nextId(name) {
    const id = this.nextIds[name];
    this.nextIds[name] += 1;
    return id;
  }
}

module.exports = new Database();
