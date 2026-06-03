/**
 * server.js
 */

const app = require("./index");
const sequelize = require("./config/db.config");
const { PORT, DB_PORT } = require("./constant");

/* Connect to the database */
(async () => {
  try {
    await sequelize.authenticate();
    console.log(`Connection has been established at http://localhost:${DB_PORT}`);
  } catch (err) {
    console.error("Unable to connect to the database", err.message);
  }
})()

app.listen(PORT, () => {
  console.log(`Running server on http://localhost:${PORT}`);
});
