/**
 * users.controller.js
 */

const {
  get_all_users,
  get_users,
  get_unapproved_users,
  handle_approve
} = require("../models/users.model.js");

async function get(req, res, next) {
  const users = await get_all_users();
  return res.status(200).json(users);
}

async function get_user_approved(req, res, next) {
  const { role, } = req.params;
  let { is_approved, search, page = 1, limit = 5, offset } = req.query;
  offset = (page - 1) * limit;

  is_approved = is_approved === "true";
  page = Number(page);
  limit = Number(limit);
  console.log(role, is_approved, search, limit, offset);

  const data = await get_users(role, is_approved, search, limit, offset);

  return res.status(200).json(data);
}

async function get_user_unapproved(req, res, next) {
  const { role } = req.params;
  const data = await get_unapproved_users(role);

  return res.status(200).json(data);
}

async function approve(req, res, next) {
  const { id } = req.params;
  const { role, is_approved } = req.body;
  const data = await handle_approve(id, role, is_approved);

  return res.status(200).json(data);
}

module.exports = {
  get,
  get_user_approved,
  get_user_unapproved,
  approve
};
