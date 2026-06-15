/* users.route.js */

const router = require("express").Router();

const { user } = require("../controllers/");
const async_handler = require("../utils/async_handler.util");

/* GET /api/users */
router.get("/", async_handler(user.get));

/* GET /api/users/:role?is_approved */
router.get("/:role", async_handler(user.get_user_approved));

/* PUT /api/users/:id */
router.put("/:id", async_handler(user.approve));

module.exports = router;
