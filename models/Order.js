const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Order = sequelize.define('Order', {
  folio: {
    type: DataTypes.STRING(50),
    allowNull: false,
    unique: true,
  },
  client: {
    type: DataTypes.STRING(160),
    allowNull: false,
  },
  contact: {
    type: DataTypes.STRING(120),
    allowNull: false,
  },
  createdAtDate: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  deliveryDate: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  deliveryWindow: {
    type: DataTypes.STRING(60),
    allowNull: false,
  },
  total: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false,
    defaultValue: 0,
  },
  paymentStatus: {
    type: DataTypes.STRING(40),
    allowNull: false,
  },
  status: {
    type: DataTypes.STRING(40),
    allowNull: false,
  },
  priority: {
    type: DataTypes.STRING(30),
    allowNull: false,
  },
  owner: {
    type: DataTypes.STRING(80),
    allowNull: false,
  },
  items: {
    type: DataTypes.JSON,
    allowNull: false,
    defaultValue: [],
  },
  notes: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
}, {
  tableName: 'orders',
});

module.exports = Order;
