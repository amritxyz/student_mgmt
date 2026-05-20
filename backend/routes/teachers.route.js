/* teachers.route.js */

const router = require("express").Router();

const { get, get_all, delete_teacher } = require("../controllers/teachers.controller.js");
const async_handler = require("../utils/async_handler.util.js");

/* GET /api/teachers/ */
router.get("/", async_handler(get));

/* GET /api/teachers/all */
router.get("/all", async_handler(get_all));

/* DELETE /api/teachers/ */
router.delete("/:id", async_handler(delete_teacher));

module.exports = router;
