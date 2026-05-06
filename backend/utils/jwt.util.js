/**
 * jwt.util.js
 *
 * This file constains JSON web token related helper functions.
 * Provides functions to create and verify token used for authentication.
 */
const jwt = require("jsonwebtoken");
const { JWT_SECRET, JWT_EXPIRE } = require("../constant.js");

function create_token(payload) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRE })
}

function verify_token(token) {
  return jwt.verify(token, JWT_SECRET);
}

module.exports = {
  create_token,
  verify_token
};
