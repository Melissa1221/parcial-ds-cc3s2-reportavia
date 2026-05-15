const IncidenciasService = require('../services/incidenciasService');
const IncidenciasRepository = require('../repositories/incidenciasRepository');

const service = new IncidenciasService(new IncidenciasRepository());

exports.listar = (req, res, next) => {
  try {
    const { categoria, estado } = req.query;
    res.json(service.listar({ categoria, estado }));
  } catch (e) { next(e); }
};

exports.obtener = (req, res, next) => {
  try { res.json(service.obtener(req.params.id)); }
  catch (e) { next(e); }
};

exports.crear = (req, res, next) => {
  try {
    const i = service.crear(req.body);
    res.status(201).json(i);
  } catch (e) { next(e); }
};

exports.atender = (req, res, next) => {
  try { res.json(service.atender(req.params.id)); }
  catch (e) { next(e); }
};

exports.resolver = (req, res, next) => {
  try { res.json(service.resolver(req.params.id)); }
  catch (e) { next(e); }
};

exports.eliminar = (req, res, next) => {
  try {
    service.eliminar(req.params.id);
    res.status(204).send();
  } catch (e) { next(e); }
};

exports.subirAdjuntos = (req, res, next) => {
  try {
    const archivos = (req.files || []).map(f => ({
      nombre: f.originalname,
      url: `/uploads/${f.filename}`,
      mime: f.mimetype,
      bytes: f.size,
    }));
    if (archivos.length === 0) {
      const e = new Error('no se enviaron archivos');
      e.statusCode = 400;
      throw e;
    }
    const i = service.agregarAdjuntos(req.params.id, archivos);
    res.status(201).json(i);
  } catch (e) { next(e); }
};

exports._service = service;
