const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Sale = sequelize.define('Sale', {
  folio: {
    type: DataTypes.STRING(60),
    allowNull: false,
    unique: true,
  },
  generatedOrderId: {
    type: DataTypes.STRING(60),
    allowNull: false,
  },
  clientId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  client: {
    type: DataTypes.STRING(160),
    allowNull: false,
  },
  productId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  product: {
    type: DataTypes.STRING(160),
    allowNull: false,
  },
  quantity: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false,
  },
  unit: {
    type: DataTypes.STRING(30),
    allowNull: false,
  },
  unitPrice: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false,
  },
  total: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false,
  },
  grossProfit: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false,
  },
  paymentStatus: {
    type: DataTypes.STRING(40),
    allowNull: false,
  },
  paymentMethod: {
    type: DataTypes.STRING(60),
    allowNull: false,
  },
  saleDate: {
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
  notes: {
    type: DataTypes.TEXT,
    allowNull: false,
    defaultValue: '',
  },
  seller: {
    type: DataTypes.STRING(120),
    allowNull: false,
  },
}, {
  tableName: 'sales',
});

module.exports = Sale;
