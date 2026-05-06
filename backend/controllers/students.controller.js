/**
 * students.controller.js
 */

const { get_all_students } = require("../models/students.model.js");
const app_error = require("../utils/error.util.js");

async function get_students(req, res) {
  const user = await get_all_students();
  if (!user || user.length === 0)
    throw new app_error("Unable to fetch students", 500);

  return res.status(201).json(user);
}

module.exports = {
  get_students
};
