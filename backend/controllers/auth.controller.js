/**
 * auth.controller.js
 */

const bcrypt = require("bcrypt");

const { User, Student, Teacher } = require("../models");

const app_error = require("../utils/error.util.js");
const jwt_util = require("../utils/jwt.util.js");

async function register(req, res) {
  const { role, user_name, email, password } = req.body;

  // validation
  if (!role || !user_name || !email || !password) {
    throw new app_error("All fields are required", 400);
  }

  if (!["student", "teacher", "admin"].includes(role)) {
    throw new app_error("Role must be student, teacher, or admin", 400);
  }

  if (password.length < 6) {
    throw new app_error("Password must be at least 6 characters", 400);
  }

  // check existing user
  const existing = await User.findOne({ where: { email } });

  if (existing) {
    throw new app_error("Email already registered", 409);
  }

  // hash password
  const password_hash = await bcrypt.hash(password, 10);

  // create user
  const user = await User.create({
    role,
    user_name,
    email,
    password_hash,
  });

  // role-based profile creation
  if (role === "student") {
    await Student.create({ user_id: user.id });
  }

  if (role === "teacher") {
    await Teacher.create({
      user_id: user.id,
      department: null,
      hire_date: null,
      specialization: null,
    });
  }

  return res.status(201).json({
    message: `${role} registered successfully`,
    user_id: user.id,
  });
}

async function login(req, res) {
  const { email, password } = req.body;

  if (!email || !password) {
    throw new app_error("email and password are required", 400);
  }

  const user = await User.findOne({ where: { email } });

  if (!user) {
    throw new app_error("Invalid credentials", 401);
  }

  const match = await bcrypt.compare(password, user.password_hash);

  if (!match) {
    throw new app_error("Invalid credentials", 401);
  }

  const token = jwt_util.create_token({
    id: user.id,
    role: user.role,
  });

  return res.status(200).json({ token });
}

module.exports = {
  register,
  login,
};
