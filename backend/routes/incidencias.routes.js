const express = require('express');
const ctrl = require('../controllers/incidenciasController');

const router = express.Router();

router.get('/',                ctrl.listar);
router.get('/:id',             ctrl.obtener);
router.post('/',               ctrl.crear);
router.patch('/:id/atender',   ctrl.atender);
router.patch('/:id/resolver',  ctrl.resolver);
router.delete('/:id',          ctrl.eliminar);

module.exports = router;
