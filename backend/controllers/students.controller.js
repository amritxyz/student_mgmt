/**
 * students.controller.js
 */

const pool = require("../config/db.config.js");
const becrypt = require("bcrypt");

const { insert_student } = require("../models/students.model.js");
const { insert_user } = require("../models/users.model.js");
const { insert_teacher } = require("../models/teachers.model.js");

async function insert(req, res) {
  const { id, role, email, password } = req.body;

  if (!id || !role || !email || !password) {
    res.status(400).json({
      message: "All fields are required"
    })
  }

  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    const password_hash = becrypt.hash(password, 10);
    const user = await insert_user(client, role, user_name, email, password_hash);

    if (role === "student")
      await insert_student(client, user.id);
    else if (role === "teacher")
      await insert_teacher(client, user.id);

    await client.query("COMMIT");
    return res.status(201).json({
      message: `${role} created successfully`
    });
  } catch (err) {
    await client.query("ROLLBACK");
    console.error("[ERROR] insert user:", err.message);

    return res.status(500).json({
      message: "Internal server error"
    });
  } finally {
    client.release();
  }
}

module.exports = {
  insert
};
