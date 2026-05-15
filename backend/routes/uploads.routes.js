const express = require('express');
const upload = require('../middlewares/upload');

const router = express.Router();

router.post('/', upload.array('archivos', 5), (req, res, next) => {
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
    res.status(201).json({ archivos });
  } catch (e) { next(e); }
});

module.exports = router;
