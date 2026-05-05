/**
 * users.controller.js
 */

const {
  create_users_profile
} = require("../models/users.model.js");

async function create(req, res) {
  const data = { role, user_name, email, password };
  const { role, user_name, email, password } = req.body;

  for (const [key, value] of Object.entries(data)) {
    if (!value) {
      return res.status(400).json({
        message: `${key} is required`
      })
    }
  }

  try {
    await create_users_profile();
  } catch (err) {}
}
