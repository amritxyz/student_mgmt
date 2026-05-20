/**
 * auth.controller.js
 */

const bcrypt = require("bcrypt");

const { insert_user, get_user_by_email } = require("../models/users.model.js");
const { insert_student } = require("../models/students.model.js");
const { insert_teacher } = require("../models/teachers.model.js");
const app_error = require("../utils/error.util.js");
const { create_token } = require("../utils/jwt.util.js");

async function register(req, res) {
  const { role, user_name, email, password } = req.body;

  if (!role || !user_name || !email || !password)
    throw new app_error("All fields are required", 400);

  if (!["student", "teacher", "admin"].includes(role))
    throw new app_error("Role must be student or teacher", 400);

  if (password.length < 6)
    throw new app_error("Password must be 6 characters long", 400);

  const client = req.db;

  const exising = await get_user_by_email(email);
  if (exising)
    throw new app_error("Email already registered", 409);

  const password_hash = await bcrypt.hash(password, 10);
  const user = await insert_user(client, role, user_name, email, password_hash);

  if (role === "student")
    await insert_student(client, user.id);
  else
    await insert_teacher(client, user.id);

  return res.status(201).json({ message: `${role} registered successfully` });
}

async function login(req, res, next) {
  const { email, password } = req.body;

  if (!email || !password)
    throw new app_error("Email and password are required", 400);

  const user = await get_user_by_email(email);
  if (!user)
    throw new app_error("Invalid credentials", 401);

  const match = await bcrypt.compare(password, user.password_hash);
  if (!match)
    throw new app_error("Invalid credentials", 401);

  const token = create_token({ id: user.id, role: user.role });

  return res.status(200).json({ token });
}

module.exports = {
  register,
  login,
};
