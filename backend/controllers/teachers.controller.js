/**
 * teachers.controller.js
 */

const { get_all_teachers, get_teachers, delete_teachers_by_id } = require("../models/teachers.model.js");
const app_error = require("../utils/error.util.js");

async function get(req, res, next) {
  const data = await get_all_teachers();

  if (!data || data.length === 0)
    throw new app_error("No data in database", 404);
  else
    return res.status(200).json(data);
}

async function delete_teacher(req, res, next) {
  const { id } = req.params;
  await delete_teachers_by_id(id);
  return res.status(200).json({ message: "Teacher deleted successfully"});
}

async function get_teachers_paginated(req, res) {
  try {
    const {
      page = 1,
      limit = 10,
      search = "",
      sort = "created_at",
      order = "desc"
    } = req.query;

    const offset = (page - 1) * limit;

    const data = await get_teachers(
      sort,
      order,
      search,
      limit,
      offset
    );

    res.json({
      page: Number(page),
      limit: Number(limit),
      data
    });

  } catch (err) {
    next(err);
  }
}

module.exports = {
  get,
  get_teachers_paginated,
  delete_teacher
};
