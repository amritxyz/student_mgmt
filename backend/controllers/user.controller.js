/**
 * users.controller.js
 */

const { get_all_users } = require("../models/users.model.js");

async function get(req, res, next) {
  const users = await get_all_users();
  return res.status(200).json(users);
}

module.exports = {
  get,
};
