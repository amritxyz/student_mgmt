/**
 * db.config.js
 *
 * This file manages pg's pool connection on database.
 */
const {
  DB,
  DB_HOST,
  DB_NAME,
  DB_USER,
  DB_PASS
} = require("../constant");
const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(DB_NAME, DB_USER, DB_PASS, {
  host: DB_HOST,
  dialect: DB,
});

module.exports = sequelize;
