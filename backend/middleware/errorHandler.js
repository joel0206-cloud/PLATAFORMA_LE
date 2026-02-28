const errorHandler = (err, req, res, next) => {
  console.error('=== ERROR HANDLER ===');
  console.error('Error:', err.message);
  console.error('Stack:', err.stack);
  const status = err.status || 500;
  res.status(status).json({
    message: err.message || 'Error interno del servidor'
  });
};

module.exports = errorHandler;
