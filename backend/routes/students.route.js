/* students.route.js */

const router = require("express").Router();

const { get_paginated_students, get_non_paginated_students, delete_student } = require("../controllers/students.controller.js");
const async_hander = require("../utils/async_handler.util.js");

/* GET /api/students */
router.get("/", async_hander(get_paginated_students))

/* GET /api/students/all */
router.get("/all", async_hander(get_non_paginated_students));

/* DELETE /api/students/:id */
router.delete("/:id", async_hander(delete_student))

module.exports = router;
