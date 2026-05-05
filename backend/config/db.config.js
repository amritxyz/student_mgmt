require("dotenv").config();

const Pool = require("pg");

const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
})

pool.on("connect", () => {
  console.log("[DB] connected successfully.");
})

pool.error("error", (err) => {
  console.error("[DB] Unexpected error:", err.message);
})

module.exports = pool;
