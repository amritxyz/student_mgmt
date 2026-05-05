const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors({ origin: "localhost:5173", credentials: true }));
app.use(express.json());

app.use((_, res) => {
  res.status(404).json({ message: "Route not found" });
});

module.exports = app;
