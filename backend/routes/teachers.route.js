/* teachers.route.js */

const router = require("express").Router();

const { get } = require("../controllers/teachers.controller.js");
const async_handler = require("../utils/async_handler.util.js");

/* POST /api/teachers/ */
router.get("/", async_handler(get));

module.exports = router;
