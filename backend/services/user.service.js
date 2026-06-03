const { User, Student, Teacher } = require("../models");
const { Op } = require("sequelize");

async function insert_user(role, user_name, email, password_hash) {
  const user = await User.create({
    role,
    user_name,
    email,
    password_hash,
  });

  return {
    id: user.id,
    role: user.role
  };
}

async function get_all_users() {
  return await User.findAll();
}

async function get_user_by_email(email) {
  return await User.findOne({
    where: { email },
    attributes: [
      'id',
      'role',
      'user_name',
      'email',
      'password_hash',
    ],
    raw: true,
  });
}

async function get_users(role, is_approved, search, limit, offset) {
  const Model = role === 'student' ? Student
    : role === 'teacher' ? Teacher
      : null;

  if (!Model) {
    throw new Error("Invalid role");
  }

  return await Model.findAll({
    attributes: [
      'created_at',
      'user_id',
    ],
    include: [
      {
        model: User,
        attributes: [
          'id',
          'user_name',
          'email',
          'is_approved',
        ],
        where: {
          is_approved,
          user_name: {
            [Op.iLike]: `%${search}%`,
          }
        }
      }
    ],
    order: [['created_at', 'DESC']],
    limit: Number(limit),
    offset: Number(offset)
  })
}

async function get_unapproved_users(role) {
  const Model =
    role === 'student'
      ? Student
      : role === 'teacher'
        ? Teacher
        : null;

  if (!Model) {
    throw new app_error('Invalid role', 401);
  }

  return await Model.findAll({
    attributes: [
      'created_at',
      'user_id',
    ],
    include: [
      {
        model: User,
        attributes: [
          'id',
          'user_name',
          'email',
        ],
        where: {
          is_approved: false,
        },
      },
    ],
  });
}

async function handle_approve(id, role, is_approved) {
  const [rows] = await User.update(
    { is_approved },
    {
      where: {
        id,
        role,
      },
      returning: true,
    }
  );

  return rows;
}

module.exports = {
  insert_user,
  get_users,
  get_all_users,
  get_user_by_email,
  get_unapproved_users,
  handle_approve
}
