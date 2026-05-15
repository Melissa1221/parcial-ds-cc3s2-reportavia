const CiudadanosService = require('../services/ciudadanosService');
const CiudadanosRepository = require('../repositories/ciudadanosRepository');

const service = new CiudadanosService(new CiudadanosRepository());

exports.listar = (_req, res, next) => {
  try { res.json(service.listar()); }
  catch (e) { next(e); }
};

exports.crear = (req, res, next) => {
  try {
    const c = service.crear(req.body);
    res.status(201).json(c);
  } catch (e) { next(e); }
};

exports.eliminar = (req, res, next) => {
  try {
    service.eliminar(req.params.id);
    res.status(204).send();
  } catch (e) { next(e); }
};
