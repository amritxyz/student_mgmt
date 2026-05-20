/**
 * students.controller.js
 */

const { get_students, get_all_students, delete_student_with_id } = require("../models/students.model.js");
const app_error = require("../utils/error.util.js");

async function get_paginated_students(req, res) {
  let { page = 1, limit = 10, search = "", sort = "created_at", order = "desc" } = req.query;

  page = Number(page);
  limit = Number(limit);

  const offset = (page - 1) * limit;

  const allowed_sort = ["created_at", "user_name", "email", "gpa", "major"];
  const allowed_order = ["asc", "desc"];

  if (!allowed_sort.includes(sort))
    sort = "created_at";

  if (!allowed_order.includes(order))
    order = "desc";

  const data = await get_students(search, offset, limit, sort, order);

  return res.status(200).json({
    page,
    limit,
    data
  })
}

async function get_non_paginated_students(req, res) {
  const user = await get_all_students();
  if (!user || user.length === 0)
    throw new app_error("Unable to fetch students", 500);

  return res.status(201).json(user);
}

async function delete_student(req, res) {
  const { id } = req.params;
  await delete_student_with_id(id);

  return res.status(201).json({
    success: true,
    message: "Successfully deleted student"
  })
}

module.exports = {
  get_paginated_students,
  get_non_paginated_students,
  delete_student
};
