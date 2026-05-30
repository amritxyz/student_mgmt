/**
 * server.js
 */

const app = require("./index");
const { PORT } = require("./constant");

/* Database */
const { create_users_profile } = require("./models/users.model.js");
const { create_students_profile } = require("./models/students.model.js");
const { create_teachers_profile } = require("./models/teachers.model.js");

(async () => {
  await create_users_profile()
  await create_students_profile()
  await create_teachers_profile()

  app.listen(PORT, () => {
    console.log(`Running server on http://127.0.0.1:${PORT}`);
  });
})()
