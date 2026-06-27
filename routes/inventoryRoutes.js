const express = require('express');
const { InventoryItem } = require('../models');

const router = express.Router();

router.get('/', async (req, res) => {
  const inventory = await InventoryItem.findAll({ order: [['id', 'ASC']] });
  res.json(inventory);
});

router.put('/:id', async (req, res) => {
  if (!['admin', 'inventario', 'compras'].includes(req.user.role)) {
    return res.status(403).json({ message: 'No tienes permisos para modificar inventario' });
  }

  const { stock, minStock, location, status } = req.body;
  const item = await InventoryItem.findByPk(req.params.id);

  if (!item) {
    return res.status(404).json({ message: 'Producto de inventario no encontrado' });
  }

  const nextStock = stock === undefined ? Number(item.stock) : Number(stock);
  const nextMinStock = minStock === undefined ? Number(item.minStock) : Number(minStock);

  if (nextStock < 0 || nextMinStock < 0) {
    return res.status(400).json({ message: 'Stock y minimo deben ser validos' });
  }

  await item.update({
    stock: nextStock,
    minStock: nextMinStock,
    location: location || item.location,
    status: status || (nextStock <= nextMinStock ? 'Bajo' : 'Disponible'),
  });

  return res.json(item);
});

module.exports = router;
