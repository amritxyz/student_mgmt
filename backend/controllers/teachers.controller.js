/**
 * teachers.controller.js
 */

const { get_all_teachers } = require("../models/teachers.model.js");
const app_error = require("../utils/error.util.js");

async function get(req, res, next) {
  const data = await get_all_teachers();

  if (!data || data.length === 0)
    throw new app_error("No data in database", 404);
  else
    return res.status(200).json(data);
}

module.exports = {
  get
};
