const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Product = sequelize.define('Product', {
  sku: {
    type: DataTypes.STRING(60),
    allowNull: false,
    unique: true,
  },
  name: {
    type: DataTypes.STRING(160),
    allowNull: false,
  },
  category: {
    type: DataTypes.STRING(80),
    allowNull: false,
  },
  unit: {
    type: DataTypes.STRING(30),
    allowNull: false,
    defaultValue: 'kg',
  },
  salePrice: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false,
  },
  unitCost: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false,
  },
  supplier: {
    type: DataTypes.STRING(120),
    allowNull: false,
  },
  status: {
    type: DataTypes.STRING(30),
    allowNull: false,
    defaultValue: 'Activo',
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
}, {
  tableName: 'products',
});

module.exports = Product;
