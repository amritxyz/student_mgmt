/**
 * students.controller.js
 */

const {
  get_students, get_all_students,
  delete_student_with_id,
  update_student_by_id
} = require("../services/student.service.js");
const app_error = require("../utils/error.util.js");

async function get(req, res) {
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

  return res.status(201).json({
    page,
    limit,
    data
  })
}

async function get_all(req, res) {
  let { search = "", sort = "created_at", order = "desc" } = req.query;

  const allowed_sort = ["created_at", "order"];
  const allowed_order = ["asc", "desc"];

  if (!allowed_sort.includes(sort))
    sort = "created_at";

  if (!allowed_order.includes(order))
    order = "desc";

  const data = await get_all_students(search, sort, order);
  if (!data || data.length === 0)
    throw new app_error("Unable to fetch students", 500);

  return res.status(201).json(data);
}

async function delete_student(req, res) {
  const { id } = req.params;
  await delete_student_with_id(id);

  return res.status(201).json({
    success: true,
    message: "Successfully deleted student"
  })
}

async function update_student(req, res) {
  const { id } = req.params;
  const { gpa, major } = req.body;

  await update_student_by_id(id, gpa, major);

  return res.status(201).json({
    success: true,
    message: "Successfully updated student"
  })
}

module.exports = {
  get,
  get_all,
  delete_student,
  update_student
};
