/* auth.route.js */

const router = require("express").Router();

const { register, login } = require("../controllers/auth.controller");
const transaction = require("../middlewares/transaction.middleware");
const async_handler = require("../utils/async_handler.util.js");

/* POST /api/auth/register */
router.post("/register", transaction, async_handler(register));

/* POST /api/auth/login */
router.post("/login", async_handler(login));

module.exports = router;
