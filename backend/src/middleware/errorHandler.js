/**
 * Central JSON error handler middleware.
 * Always returns clean, structured JSON errors.
 */
function errorHandler(err, req, res, next) {
  const status = err.status || err.statusCode || 500;
  const message = err.message || 'An unexpected error occurred';

  if (process.env.NODE_ENV !== 'production') {
    console.error(`[Error] ${status} ${req.method} ${req.url}: ${message}`);
    if (err.stack) console.error(err.stack);
  }

  res.status(status).json({
    success: false,
    message,
    ...(process.env.NODE_ENV !== 'production' && { stack: err.stack }),
  });
}

/**
 * 404 handler for unmatched routes.
 */
function notFound(req, res) {
  res.status(404).json({
    success: false,
    message: `Route ${req.method} ${req.url} not found`,
  });
}

module.exports = { errorHandler, notFound };
