/**
 * teachers.controller.js
 */

const pool = require("../config/db.config.js");
const { get_all_teachers } = require("../models/teachers.model.js");

async function get(req, res, next) {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");
    const data = await get_all_teachers(client);

    if (data === null)
      return res.status(501).json({
        message: "No data in database"
      })
    else
      return res.status(201).json(data);

  } catch (err) {
    client.query("ROLLBACK");
    return res.status(500).json({
      message: "Error fetching teachers"
    })
  } finally {
    client.release();
  }
}

module.exports = {
  get
};
