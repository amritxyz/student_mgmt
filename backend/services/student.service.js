const { Op } = require("sequelize");
const { Teacher, User } = require("../models");
const sequelize = require("../config/db.config");

async function insert_teacher(user_id, department, hire_date, specialization) {
  const teacher = await Teacher.create({
    user_id,
    department,
    hire_date,
    specialization,
  });

  return teacher;
}

async function get_all_teachers() {
  const teachers = await Teacher.findAll({
    include: [
      {
        model: User,
        attributes: ["user_name", "email", "role"],
        where: { role: "teacher" },
      },
    ],
  });

  return teachers;
}

async function get_teachers(sort, order, search, limit, offset) {
  // WARN safety (VERY important replacement for SQL injection risk)
  const allowedSort = ["id", "department", "created_at"];
  const allowedOrder = ["ASC", "DESC"];

  if (!allowedSort.includes(sort)) sort = "id";
  if (!allowedOrder.includes(order)) order = "ASC";

  const teachers = await Teacher.findAll({
    include: [
      {
        model: User,
        attributes: ["user_name", "email", "role"],
        where: {
          role: "teacher",
          user_name: {
            [Op.iLike]: `%${search}%`,
          },
        },
      },
    ],
    order: [[sort, order]],
    limit: Number(limit),
    offset: Number(offset),
  });

  return teachers;
}

async function delete_teachers_by_id(id) {
  return await sequelize.transaction(async (t) => {
    const teacher = await Teacher.findOne({
      where: { id },
      transaction: t,
    });

    if (!teacher) return null;

    const user_id = teacher.user_id;

    await Teacher.destroy({
      where: { id },
      transaction: t,
    });

    await User.destroy({
      where: { id: user_id },
      transaction: t,
    });

    return teacher;
  });
}

module.exports = {
  insert_teacher,
  get_all_teachers,
  get_teachers,
  delete_teachers_by_id,
};
