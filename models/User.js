const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const User = sequelize.define('User', {
  name: {
    type: DataTypes.STRING(120),
    allowNull: false,
  },
  role: {
    type: DataTypes.STRING(50),
    allowNull: false,
    unique: true,
  },
  email: {
    type: DataTypes.STRING(160),
    allowNull: false,
    unique: true,
  },
  department: {
    type: DataTypes.STRING(80),
    allowNull: false,
  },
  permissions: {
    type: DataTypes.JSON,
    allowNull: false,
    defaultValue: [],
  },
  lastAccess: {
    type: DataTypes.STRING(30),
    allowNull: false,
    defaultValue: 'Sin acceso',
  },
  passwordHash: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  contrasena: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  status: {
    type: DataTypes.STRING(30),
    allowNull: false,
    defaultValue: 'Activo',
  },
}, {
  tableName: 'users',
});

module.exports = User;
