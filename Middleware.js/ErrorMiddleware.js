const errorMiddleware = (err, req, res, next) => {
  console.error(err.stack); // يظهر الخطأ فـ console
  const status = err.status || 500; // HTTP status code
  const message = err.message || "Internal Server Error";

  res.status(status).json({
    success: false,
    error: message
  });
};

module.exports = errorMiddleware;