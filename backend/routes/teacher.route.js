/* teachers.route.js */

const router = require("express").Router();

const { teacher } = require("../controllers/");
const async_handler = require("../utils/async_handler.util.js");

/* GET /api/teachers/ */
router.get("/", async_handler(teacher.get));

/* GET /api/teachers/all */
router.get("/all", async_handler(teacher.get_all));

/* DELETE /api/teachers/ */
router.delete("/:id", async_handler(teacher.delete_teacher));

module.exports = router;
