const { DataTypes, Model } = require('sequelize');
const sequelize = require("../config/db.config");

class User extends Model { }

User.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },

    role: {
      type: DataTypes.TEXT,
      allowNull: false,
    },

    user_name: {
      type: DataTypes.TEXT,
      allowNull: false,
    },

    email: {
      type: DataTypes.TEXT,
      allowNull: false,
      unique: true,
    },

    password_hash: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: 'User',
    tableName: 'users',

    timestamps: true,

    createdAt: 'created_at',
    updatedAt: 'updated_at',

    underscored: true,
  }
);

module.exports = { User };
