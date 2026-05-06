const router = require("express").Router();

const {
  insert
} = require("../controllers/students.controller.js");

/* POST /api/students/ */
router.post("/", insert);
