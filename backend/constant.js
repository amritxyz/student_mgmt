/**
 * constant.js
 *
 * This file contains environment variable required for the server, database
 * and overall application.
 */

require("dotenv").config();

module.exports = {
  /* Server */
  PORT: process.env.PORT || 5000,

  /* JWT secret key */
  JWT_SECRET: process.env.JWT_SECRET || "sklj91k3r9feka9di2kdsamcxhziqw9",
  JWT_EXPIRE: process.env.JWT_EXPIRE || "24h",

  /* CORS */
  CORS_ORIGIN: process.env.CORS_ORIGIN || "http://localhost:3000",

  /* Database */
  DB:      process.env.DB_HOST || "postgres",
  DB_HOST: process.env.DB_HOST || "localhost",
  DB_PORT: process.env.DB_PORT || 5432,
  DB_NAME: process.env.DB_NAME || "student_mgmt_dev",
  DB_USER: process.env.DB_USER || "postgres",
  DB_PASS: process.env.DB_PASS || "",
}
