/**
 * async_handler.util.js
 *
 * This is basically a Higher-Order function that wraps async routes
 * handlers / middleware to automatically forward errors to Express
 * error-handling middleware.
 *
 * REF: https://expressjs.com/en/guide/error-handling.html
 */

function async_handler(fn) {
  return function (req, res, next) {
    Promise.resolve(fn(req, res, next)).catch((err) => next(err));
  };
}

module.exports = async_handler;
