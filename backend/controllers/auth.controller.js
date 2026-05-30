/**
 * auth.controller.js
 */

const bcrypt = require("bcrypt");

const user_model = require("../models/users.model.js");
const student_model = require("../models/students.model.js");
const teacher_model = require("../models/teachers.model.js");

const app_error = require("../utils/error.util.js");
const jwt_util = require("../utils/jwt.util.js");

async function register(req, res) {
  let { role, user_name, email, password } = req.body;

  if (!role || !user_name || !email || !password)
    ({ role, user_name, email, password } = req.query);

  if (!role || !user_name || !email || !password)
    throw new app_error("All fields are required", 400);

  if (!["student", "teacher", "admin"].includes(role))
    throw new app_error("Role must be student or teacher", 400);

  if (password.length < 6)
    throw new app_error("Password must be 6 characters long", 400);

  const client = req.db;

  const exising = await user_model.get_user_by_email(email);
  if (exising)
    throw new app_error("Email already registered", 409);

  const password_hash = await bcrypt.hash(password, 10);
  const user = await user_model.insert_user(client, role, user_name, email, password_hash);

  if (role === "student")
    await student_model.insert_student(client, user.id);
  else
    await teacher_model.insert_teacher(client, user.id);

  return res.status(201).json({ message: `${role} registered successfully` });
}

async function login(req, res, next) {
  let email, password = req.body;

  if (!email || !password) {
    ({ email, password } = req.query);
  }

  if (!email || !password)
    throw new app_error("email and password are required", 300)

  const user = await user_model.get_user_by_email(email);
  if (!user)
    throw new app_error("Invalid credentials", 401);

  const match = await bcrypt.compare(password, user.password_hash);
  if (!match)
    throw new app_error("Invalid credentials", 401);

  const token = jwt_util.create_token({ id: user.id, role: user.role });

  return res.status(200).json({ token });
}

module.exports = {
  register,
  login,
};
