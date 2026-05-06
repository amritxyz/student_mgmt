/**
 * teachers.controller.js
 */

const pool = require("../config/db.config.js");
const { get_all_teachers } = require("../models/teachers.model.js");

async function get(req, res, next) {
  try {
    const data = await get_all_teachers();

    if (data === null)
      return res.status(501).json({
        message: "No data in database"
      })
    else
      return res.status(201).json(data);

  } catch (err) {
    return res.status(500).json({
      message: "Error fetching teachers"
    })
  }
}

module.exports = {
  get
};
