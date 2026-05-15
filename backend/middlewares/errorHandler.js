module.exports = function errorHandler(err, _req, res, _next) {
  const status = err.statusCode || 500;
  if (status >= 500) console.error('[err]', err);
  res.status(status).json({ error: err.message || 'error interno' });
};
