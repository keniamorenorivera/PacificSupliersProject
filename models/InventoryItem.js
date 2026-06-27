const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const InventoryItem = sequelize.define('InventoryItem', {
  product: {
    type: DataTypes.STRING(160),
    allowNull: false,
  },
  category: {
    type: DataTypes.STRING(80),
    allowNull: false,
  },
  stock: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false,
  },
  minStock: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false,
  },
  unit: {
    type: DataTypes.STRING(30),
    allowNull: false,
    defaultValue: 'kg',
  },
  unitCost: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false,
  },
  supplier: {
    type: DataTypes.STRING(120),
    allowNull: false,
  },
  location: {
    type: DataTypes.STRING(120),
    allowNull: false,
  },
  lot: {
    type: DataTypes.STRING(80),
    allowNull: false,
  },
  expirationDate: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  status: {
    type: DataTypes.STRING(30),
    allowNull: false,
  },
}, {
  tableName: 'inventory_items',
});

module.exports = InventoryItem;
