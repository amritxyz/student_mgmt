/**
 * server.js
 */

const express = require("express");
const cors = require("cors");

const { CORS_ORIGIN } = require("./constant");

/* Middleware */
const error_handler = require("./middlewares/error.middleware");

/* Routes */
const user_route = require("./routes/users.route");
const auth_route = require("./routes/auth.route");
const students_route = require("./routes/students.route")
const teachers_route = require("./routes/teachers.route")

const app = express();

app.use(cors({ origin: CORS_ORIGIN, credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }))

app.use("/api/users", user_route);
app.use("/api/auth", auth_route);
app.use("/api/students", students_route);
app.use("/api/teachers", teachers_route);

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.use(error_handler);

module.exports = app;
