/**
 * users.controller.js
 */

const {
  get_all_users,
  get_users,
  get_unapproved_users,
  handle_approve,
} = require("../services/user.service");

async function get(req, res, next) {
  try {
    const users = await get_all_users();

    return res.status(200).json(users);
  } catch (err) {
    next(err);
  }
}

async function get_user_approved(req, res, next) {
  try {
    const { role } = req.params;

    const page = Number(req.query.page ?? 1);
    const limit = Number(req.query.limit ?? 5);
    const offset = (page - 1) * limit;

    const is_approved =
      req.query.is_approved === "true";

    const search =
      req.query.search ?? "";

    const data = await get_users(
      role,
      is_approved,
      search,
      limit,
      offset
    );

    return res.status(200).json(data);
  } catch (err) {
    next(err);
  }
}

async function get_user_unapproved(req, res, next) {
  try {
    const { role } = req.params;

    const data = await get_unapproved_users(role);

    return res.status(200).json(data);
  } catch (err) {
    next(err);
  }
}

async function approve(req, res, next) {
  try {
    const id = Number(req.params.id);

    const {
      role,
      is_approved,
    } = req.body;

    const data = await handle_approve(
      id,
      role,
      is_approved
    );

    return res.status(200).json(data);
  } catch (err) {
    next(err);
  }
}

module.exports = {
  get,
  get_user_approved,
  get_user_unapproved,
  approve,
};
