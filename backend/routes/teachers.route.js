const router = require("express").Router();

const {
  get
} = require("../controllers/teachers.controller.js");

/* POST /api/teachers/ */
router.get("/", get);

module.exports = router;
