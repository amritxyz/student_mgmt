const { User } = require("./user.model");
const { Student } = require("./student.model");
const { Teacher } = require("./teacher.model");

User.hasOne(Student, { foreignKey: "user_id" });
Student.belongsTo(User, { foreignKey: "user_id" });

User.hasOne(Teacher, { foreignKey: "user_id" });
Teacher.belongsTo(User, { foreignKey: "user_id" });

module.exports = {
  User,
  Student,
  Teacher,
};
