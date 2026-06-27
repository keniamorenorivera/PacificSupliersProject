const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Activity = sequelize.define('Activity', {
  title: {
    type: DataTypes.STRING(180),
    allowNull: false,
  },
  client: {
    type: DataTypes.STRING(160),
    allowNull: false,
  },
  owner: {
    type: DataTypes.STRING(80),
    allowNull: false,
  },
  dueDate: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  dueTime: {
    type: DataTypes.STRING(10),
    allowNull: false,
  },
  channel: {
    type: DataTypes.STRING(50),
    allowNull: false,
  },
  priority: {
    type: DataTypes.STRING(30),
    allowNull: false,
  },
  status: {
    type: DataTypes.STRING(30),
    allowNull: false,
  },
  nextStep: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
}, {
  tableName: 'activities',
});

module.exports = Activity;
