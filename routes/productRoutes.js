const express = require('express');
const { Op } = require('sequelize');
const { DeletedProduct, InventoryItem, Product } = require('../models');

const router = express.Router();

const allowedEditors = ['admin', 'compras', 'inventario'];

const canEditProducts = (req, res, next) => {
  if (!allowedEditors.includes(req.user.role)) {
    return res.status(403).json({ message: 'No tienes permisos para modificar productos' });
  }

  return next();
};

router.get('/', async (req, res) => {
  const products = await Product.findAll({ order: [['id', 'ASC']] });
  res.json(products);
});

router.post('/', canEditProducts, async (req, res) => {
  const { sku, name, category, unit, salePrice, unitCost, supplier, status, description } = req.body;

  if (!sku || !name || !category || !unit || !salePrice || !unitCost || !supplier || !status || !description) {
    return res.status(400).json({ message: 'Todos los campos del producto son requeridos' });
  }

  if (Number(salePrice) <= 0 || Number(unitCost) < 0) {
    return res.status(400).json({ message: 'Precio y costo deben ser validos' });
  }

  const duplicatedProduct = await Product.findOne({
    where: {
      [Op.or]: [{ sku }, { name }],
    },
  });

  if (duplicatedProduct) {
    return res.status(409).json({ message: 'Ya existe un producto con ese SKU o nombre' });
  }

  const product = await Product.create({
    sku,
    name,
    category,
    unit,
    salePrice,
    unitCost,
    supplier,
    status,
    description,
  });

  return res.status(201).json(product);
});

router.delete('/:id', async (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Solo el administrador puede eliminar productos' });
  }

  const { reason } = req.body;

  if (!reason) {
    return res.status(400).json({ message: 'La causa de eliminacion es requerida' });
  }

  const product = await Product.findByPk(req.params.id);

  if (!product) {
    return res.status(404).json({ message: 'Producto no encontrado' });
  }

  await DeletedProduct.create({
    sku: product.sku,
    name: product.name,
    deletionReason: reason,
    deletedAtDate: new Date().toISOString().slice(0, 10),
  });

  await InventoryItem.destroy({ where: { product: product.name } });
  await product.destroy();

  return res.json({ message: 'Producto eliminado correctamente' });
});

module.exports = router;
