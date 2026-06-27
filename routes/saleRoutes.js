const express = require('express');
const sequelize = require('../config/database');
const {
  Activity,
  Client,
  InventoryItem,
  Order,
  Product,
  Sale,
} = require('../models');

const router = express.Router();

const toPublicSale = (sale) => ({
  id: sale.id,
  folio: sale.folio,
  generatedOrderId: sale.generatedOrderId,
  clientId: sale.clientId,
  client: sale.client,
  productId: sale.productId,
  product: sale.product,
  quantity: Number(sale.quantity || 0),
  unit: sale.unit,
  unitPrice: Number(sale.unitPrice || 0),
  total: Number(sale.total || 0),
  grossProfit: Number(sale.grossProfit || 0),
  paymentStatus: sale.paymentStatus,
  paymentMethod: sale.paymentMethod,
  saleDate: sale.saleDate,
  deliveryDate: sale.deliveryDate,
  deliveryWindow: sale.deliveryWindow,
  notes: sale.notes,
  seller: sale.seller,
});

const toPublicOrder = (order) => ({
  id: order.folio,
  folio: order.folio,
  client: order.client,
  contact: order.contact,
  createdAt: order.createdAtDate,
  deliveryDate: order.deliveryDate,
  deliveryWindow: order.deliveryWindow,
  total: Number(order.total || 0),
  paymentStatus: order.paymentStatus,
  status: order.status,
  priority: order.priority,
  owner: order.owner,
  items: order.items || [],
  notes: order.notes,
});

router.get('/', async (req, res) => {
  const sales = await Sale.findAll({ order: [['id', 'DESC']] });
  res.json(sales.map(toPublicSale));
});

router.post('/', async (req, res) => {
  if (!['admin', 'ventas', 'gerencia'].includes(req.user.role)) {
    return res.status(403).json({ message: 'No tienes permisos para registrar ventas' });
  }

  const {
    clientId,
    productId,
    quantity,
    paymentStatus,
    paymentMethod,
    deliveryDate,
    deliveryWindow,
    notes,
  } = req.body;

  if (!clientId || !productId || !quantity || !paymentStatus || !paymentMethod || !deliveryDate || !deliveryWindow) {
    return res.status(400).json({ message: 'Cliente, producto, cantidad, pago y entrega son requeridos' });
  }

  const numericQuantity = Number(quantity);

  if (!Number.isFinite(numericQuantity) || numericQuantity <= 0) {
    return res.status(400).json({ message: 'La cantidad debe ser mayor a cero' });
  }

  const allowedPaymentStatuses = ['Pagado', 'Pendiente', 'Credito'];

  if (!allowedPaymentStatuses.includes(paymentStatus)) {
    return res.status(400).json({ message: 'Estado de pago no valido' });
  }

  let result;

  try {
    result = await sequelize.transaction(async (transaction) => {
    const client = await Client.findByPk(clientId, { transaction });
    const product = await Product.findByPk(productId, { transaction });

    if (!client) {
      const error = new Error('Cliente no encontrado');
      error.statusCode = 404;
      throw error;
    }

    if (!product || product.status !== 'Activo') {
      const error = new Error('Producto no encontrado o inactivo');
      error.statusCode = 404;
      throw error;
    }

    const inventoryItem = await InventoryItem.findOne({
      where: { product: product.name },
      transaction,
      lock: transaction.LOCK.UPDATE,
    });

    if (!inventoryItem) {
      const error = new Error('El producto seleccionado no tiene inventario registrado');
      error.statusCode = 400;
      throw error;
    }

    const currentStock = Number(inventoryItem.stock || 0);

    if (currentStock < numericQuantity) {
      const error = new Error(`Stock insuficiente. Disponible: ${currentStock} ${inventoryItem.unit}`);
      error.statusCode = 400;
      throw error;
    }

    const today = new Date().toISOString().slice(0, 10);
    const saleId = Date.now();
    const unitPrice = Number(product.salePrice || 0);
    const unitCost = Number(product.unitCost || 0);
    const total = numericQuantity * unitPrice;
    const grossProfit = total - (numericQuantity * unitCost);
    const saleFolio = `V-${saleId}`;
    const generatedOrderId = `P-V-${saleId}`;
    const nextStock = currentStock - numericQuantity;

    const sale = await Sale.create({
      folio: saleFolio,
      generatedOrderId,
      clientId: client.id,
      client: client.name,
      productId: product.id,
      product: product.name,
      quantity: numericQuantity,
      unit: product.unit,
      unitPrice,
      total,
      grossProfit,
      paymentStatus,
      paymentMethod,
      saleDate: today,
      deliveryDate,
      deliveryWindow,
      notes: notes || '',
      seller: req.user.name,
    }, { transaction });

    const order = await Order.create({
      folio: generatedOrderId,
      client: client.name,
      contact: client.contact,
      createdAtDate: today,
      deliveryDate,
      deliveryWindow,
      total,
      paymentStatus,
      status: 'Preparando',
      priority: 'Media',
      owner: 'Ventas',
      items: [`${product.name} ${numericQuantity} ${product.unit}`],
      notes: notes || `Venta registrada por ${req.user.name}`,
    }, { transaction });

    const activity = await Activity.create({
      title: `Seguimiento venta ${saleFolio}`,
      client: client.name,
      owner: 'Ventas',
      dueDate: deliveryDate,
      dueTime: deliveryWindow.split(' - ')[0] || '09:00',
      channel: 'Telefono',
      priority: 'Media',
      status: 'Programado',
      nextStep: `Confirmar entrega de ${product.name}`,
    }, { transaction });

    await inventoryItem.update({
      stock: nextStock,
      status: nextStock <= Number(inventoryItem.minStock || 0) ? 'Bajo' : 'Disponible',
    }, { transaction });

    await client.update({
      totalSales: Number(client.totalSales || 0) + total,
      ordersCount: Number(client.ordersCount || 0) + 1,
      lastOrderDate: today,
      status: 'Activo',
    }, { transaction });

      return {
      sale: toPublicSale(sale),
      order: toPublicOrder(order),
      activity,
      inventoryItem,
      client,
    };
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      message: error.message || 'No se pudo registrar la venta',
    });
  }

  return res.status(201).json(result);
});

module.exports = router;
