/* users.route.js */

const router = require("express").Router();

const { get } = require("../controllers/user.controller");
const async_handler = require("../utils/async_handler.util");

/* GET /api/users */
router.get("/", async_handler(get));

module.exports = router;
