const router = require("express").Router();

const {
  get,
  insert
} = require("../controllers/user.controller");

/* GET users */
router.get("/", get);

/* POST users */
router.post("/", insert);

module.exports = router;
