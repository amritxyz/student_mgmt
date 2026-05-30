/**
 * db.config.js
 *
 * This file manages pg's pool connection on database.
 */
const {
  DB_HOST,
  DB_PORT,
  DB_NAME,
  DB_USER,
  DB_PASS
} = require("../constant");
const { Pool } = require("pg");

const pool = new Pool({
  host: DB_HOST,
  port: DB_PORT,
  database: DB_NAME,
  user: DB_USER,
  password: DB_PASS,
})

pool.on("connect", () => {
  console.log("[DB] connected successfully.");
})

pool.on("error", (err) => {
  console.error("[DB] Unexpected error:", err.message);
})

module.exports = pool;
