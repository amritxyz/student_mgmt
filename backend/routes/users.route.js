/* users.route.js */

const router = require("express").Router();

const { get, get_user_approved, get_user_unapproved, approve } = require("../controllers/user.controller");
const async_handler = require("../utils/async_handler.util");

/* GET /api/users */
router.get("/", async_handler(get));

/* GET /api/users/:role?is_approved */
router.get("/:role", async_handler(get_user_approved));

/* PUT /api/users/:id */
router.put("/:id", async_handler(approve));

module.exports = router;
