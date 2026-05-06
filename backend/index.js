/**
 * server.js
 */

const express = require("express");
const cors = require("cors");

const { CORS_ORIGIN } = require("./constant.js");

/* Database */
const { create_users_profile } = require("./models/users.model.js");
const { create_students_profile } = require("./models/students.model.js");
const { create_teachers_profile } = require("./models/teachers.model.js");

/* Routes */
const user_route = require("./routes/users.route.js");
const students_route = require("./routes/students.route.js")
const teachers_route = require("./routes/teachers.route.js")

const app = express();

app.use(cors({ origin: CORS_ORIGIN, credentials: true }));
app.use(express.json());

(async () => {
  await create_users_profile()
  await create_students_profile()
  await create_teachers_profile()
})()

app.use("/api/users", user_route);
// app.use("/api/students", students_route);
app.use("/api/teachers", teachers_route);

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

module.exports = app;
