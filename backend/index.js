/**
 * server.js
 */

const express = require("express");
const cors = require("cors");

const { CORS_ORIGIN } = require("./constant");

/* Middleware */
const error_handler = require("./middlewares/error.middleware");

/* Routes */
const { routes } = require("./routes/");

const app = express();

app.use(cors({ origin: CORS_ORIGIN, credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }))

app.use("/api/users", routes.user);
app.use("/api/auth", routes.auth);
app.use("/api/students", routes.student);
app.use("/api/teachers", routes.teacher);

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.use(error_handler);

module.exports = app;
