const express = require('express');
const cors = require('cors');

const logger = require('./middlewares/logger');
const errorHandler = require('./middlewares/errorHandler');

const incidenciasRouter = require('./routes/incidencias.routes');

const app = express();

app.use(cors());
app.use(express.json());
app.use(logger);

app.use('/api/incidencias', incidenciasRouter);

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', tiempo: new Date().toISOString() });
});

app.use(errorHandler);

module.exports = app;
