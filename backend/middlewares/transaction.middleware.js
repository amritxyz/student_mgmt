/*
 * transaction.middleware.js
 *
 * This is a Express middleware to wrap every request in a database transaction.
 * Automatic (BEGIN) , (COMMIT) and (ROLLBACK) based on response status.
 */

const pool = require("../config/db.config.js");

async function transaction(req, res, next) {
  const client = await pool.connect();

  req.db = client;

  try {
    await client.query("BEGIN");

    res.on("finish", async() => {
      if (res.statusCode < 400) {
        try {
          await client.query("COMMIT");
        } catch (err) {
          console.error("[TX] commit error", err.message);
        }
      } else {
        try {
          await client.query("ROLLBACK");
        } catch (err) {
          console.error("[TX] rollback error", err.message);
        }
      }
      client.release();
    })

    next();
  } catch (err) {
    await client.query("ROLLBACK");
    client.release();
    next(err);
  }
}

module.exports = transaction;
