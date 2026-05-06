/**
 * users.controller.js
 */

const bcrypt = require("bcrypt");
const pool = require("../config/db.config.js");

const { insert_user, get_all_users } = require("../models/users.model.js");
const { insert_student } = require("../models/students.model.js");
const { insert_teacher } = require("../models/teachers.model.js");

async function insert(req, res) {
  const { role, user_name, email, password } = req.body;

  if (!role || !user_name || !email || !password) {
    return res.status(400).json({ message: "all fields are required" })
  }

  const client = await pool.connect();

  try {
    const password_hash = await bcrypt.hash(password, 10);
    const user = await insert_user(client, role, user_name, email, password_hash);

    if (user.role === "student")
      await insert_student(client, user.id);
    else if (user.role === "teacher")
      await insert_teacher(client, user.id);

    await client.query("COMMIT");
    return res.status(201).json({ message: `${role} created successfully` });
  } catch (err) {
    console.error("[ERROR] create user:", err.message);
    return res.status(500).json({ message: "Internal server error" });
  } finally {
    client.release();
  }
}

async function get(_, res, _) {
  try {
    const users = await get_all_users();
    return res.status(200).json(users);
  } catch (err) {
    return res.status(401).json({ success: false, message: "No users found" })
  }
}

module.exports = {
  insert,
  get,
};
