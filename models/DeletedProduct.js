const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const DeletedProduct = sequelize.define('DeletedProduct', {
  sku: {
    type: DataTypes.STRING(60),
    allowNull: false,
  },
  name: {
    type: DataTypes.STRING(160),
    allowNull: false,
  },
  deletionReason: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  deletedAtDate: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
}, {
  tableName: 'deleted_products',
});

module.exports = DeletedProduct;
