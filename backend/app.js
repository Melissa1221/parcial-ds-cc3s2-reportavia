const express = require('express');
const cors = require('cors');
const path = require('path');

const logger = require('./middlewares/logger');
const errorHandler = require('./middlewares/errorHandler');

const incidenciasRouter = require('./routes/incidencias.routes');
const ciudadanosRouter = require('./routes/ciudadanos.routes');
const uploadsRouter = require('./routes/uploads.routes');

const app = express();

app.use(cors());
app.use(express.json());
app.use(logger);

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use('/api/incidencias', incidenciasRouter);
app.use('/api/ciudadanos', ciudadanosRouter);
app.use('/api/uploads', uploadsRouter);

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', tiempo: new Date().toISOString() });
});

app.use(errorHandler);

module.exports = app;
