/**
 * server.js
 */

const app = require("./index");
const { PORT } = require("./constant");

app.listen(PORT, () => {
  console.log(`Running server on http://localhost:${PORT}`);
});
