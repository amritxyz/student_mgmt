/* students.route.js */

const router = require("express").Router();

const { student } = require("../controllers/")
const async_hander = require("../utils/async_handler.util.js");

/* GET /api/students */
router.get("/", async_hander(student.get))

/* GET /api/students/all */
router.get("/all", async_hander(student.get_all));

/* DELETE /api/students/:id */
router.delete("/:id", async_hander(student.delete_student))

/* PUT /api/students/:id */
router.put("/:id", async_hander(student.update_student))

module.exports = router;
