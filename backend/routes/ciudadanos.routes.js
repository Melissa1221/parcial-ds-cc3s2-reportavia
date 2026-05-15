const express = require('express');
const ctrl = require('../controllers/ciudadanosController');

const router = express.Router();

router.get('/',       ctrl.listar);
router.post('/',      ctrl.crear);
router.delete('/:id', ctrl.eliminar);

module.exports = router;
