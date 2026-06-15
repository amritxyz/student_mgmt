/* auth.route.js */

const router = require("express").Router();

const { auth } = require("../controllers/");
const async_handler = require("../utils/async_handler.util.js");

/* POST /api/auth/register */
router.post("/register", async_handler(auth.register));

/* POST /api/auth/login */
router.post("/login", async_handler(auth.login));

module.exports = router;
