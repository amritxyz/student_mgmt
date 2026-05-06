/* students.route.js */

const router = require("express").Router();

const { get_students } = require("../controllers/students.controller.js");
const async_hander = require("../utils/async_handler.util.js");

/* GET /api/students */
router.get("/", async_hander(get_students))

module.exports = router;
