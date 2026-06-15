const auth = require("./auth.route.js");
const user = require("./user.route.js");
const student = require("./student.route.js");
const teacher = require("./teacher.route.js");

module.exports = {
  routes: { auth, user, student, teacher }
}
