const express = require('express');
const { Order } = require('../models');

const router = express.Router();

const toPublicOrder = (order) => ({
  id: order.folio,
  folio: order.folio,
  sourceActivityId: order.sourceActivityId,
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
  const orders = await Order.findAll({ order: [['id', 'DESC']] });
  res.json(orders.map(toPublicOrder));
});

router.put('/:folio', async (req, res) => {
  if (!['admin', 'operaciones', 'logistica', 'ventas', 'cobranza'].includes(req.user.role)) {
    return res.status(403).json({ message: 'No tienes permisos para editar pedidos' });
  }

  const { status, paymentStatus, deliveryDate, deliveryWindow, notes } = req.body;
  const order = await Order.findOne({ where: { folio: req.params.folio } });

  if (!order) {
    return res.status(404).json({ message: 'Pedido no encontrado' });
  }

  const orderStatuses = ['Pendiente', 'Preparando', 'En ruta', 'Entregado'];
  const paymentStatuses = ['Pagado', 'Pendiente', 'Credito'];

  if (status && !orderStatuses.includes(status)) {
    return res.status(400).json({ message: 'Estado de pedido no valido' });
  }

  if (paymentStatus && !paymentStatuses.includes(paymentStatus)) {
    return res.status(400).json({ message: 'Estado de pago no valido' });
  }

  await order.update({
    status: status || order.status,
    paymentStatus: paymentStatus || order.paymentStatus,
    deliveryDate: deliveryDate || order.deliveryDate,
    deliveryWindow: deliveryWindow || order.deliveryWindow,
    notes: notes ?? order.notes,
  });

  return res.json(toPublicOrder(order));
});

module.exports = router;
