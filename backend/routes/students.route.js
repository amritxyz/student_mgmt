/* students.route.js */

const router = require("express").Router();

const {
  get, get_all,
  delete_student,
  update_student
} = require("../controllers/students.controller.js");
const async_hander = require("../utils/async_handler.util.js");

/* GET /api/students */
router.get("/", async_hander(get))

/* GET /api/students/all */
router.get("/all", async_hander(get_all));

/* DELETE /api/students/:id */
router.delete("/:id", async_hander(delete_student))

/* PUT /api/students/:id */
router.put("/:id", async_hander(update_student))

module.exports = router;
