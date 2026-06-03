const { DataTypes, Model } = require("sequelize");
const sequelize = require("../config/db.config");

class Student extends Model { }

Student.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },

    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      unique: true,
    },

    gpa: {
      type: DataTypes.DECIMAL(3, 2),
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: "Student",
    tableName: "students",
    timestamps: true,
    underscored: true,
  }
);

module.exports = { Student };
