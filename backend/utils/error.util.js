/**
 * error.util.js
 *
 * This app_error is a custom Error class used to represt "operational errors"
 * i.e., expected error like validation failure, not-found, unauthorized, etc.
 *
 * REF: https://expressjs.com/en/guide/error-handling.html
 */

class app_error extends Error {
  constructor (message, status_code) {
    super(message);
    this.status_code = status_code;
    this.is_operational = true;

    Error.captureStackTrace(this, this.constructor);
  }
}

module.exports = app_error;
