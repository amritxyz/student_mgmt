const { DataTypes, Model } = require("sequelize");
const sequelize = require("../config/db.config");

class Teacher extends Model { }

Teacher.init(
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

    department: {
      type: DataTypes.TEXT,
      allowNull: true,
    },

    hire_date: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },

    specialization: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: "Teacher",
    tableName: "teachers",
    timestamps: true,
    underscored: true,
  }
);

module.exports = { Teacher };
