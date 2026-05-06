/*
 * error.middleware.js
 *
 * Global Express error_handler middleware.
 * Which catches all errors passed via next(err)
 *
 * REF: https://expressjs.com/en/guide/error-handling.html
 */

function error_handler(err, req, res, next) {
  console.log(err);

  const status = err.status_code || 500;
  const is_dev = process.env.NODE_ENV === "development";

  /* operational errors */
  if (err.is_operational) {
    return res.status(status).json({
      success: false,
      message: err.message,
      ...(is_dev && { stack: err.stack })
    });
  }

  /* Unknown errors */
  res.status(status).json({
    success: false,
    message: "Internal server error",
    ...(is_dev && {
      error: err.message,
      stack: err.stack
    })
  });
}

module.exports = error_handler;
