const express = require('express');
const { Activity, Client, Order, Sale } = require('../models');

const router = express.Router();

router.get('/', async (req, res) => {
  const clients = await Client.findAll({ order: [['id', 'ASC']] });
  res.json(clients);
});

router.get('/:id/history', async (req, res) => {
  const client = await Client.findByPk(req.params.id);

  if (!client) {
    return res.status(404).json({ message: 'Cliente no encontrado' });
  }

  const [sales, orders, activities] = await Promise.all([
    Sale.findAll({ where: { clientId: client.id }, order: [['id', 'DESC']] }),
    Order.findAll({ where: { client: client.name }, order: [['id', 'DESC']] }),
    Activity.findAll({ where: { client: client.name }, order: [['id', 'DESC']] }),
  ]);

  return res.json({ client, sales, orders, activities });
});

router.post('/', async (req, res) => {
  const { name, contact, email, phone, address, category, status } = req.body;

  if (!name || !contact || !email || !phone || !address || !category || !status) {
    return res.status(400).json({
      message: 'Nombre, contacto, correo, telefono, direccion, categoria y estado son requeridos',
    });
  }

  const existingClient = await Client.findOne({ where: { email } });

  if (existingClient) {
    return res.status(409).json({ message: 'Ya existe un cliente con ese correo' });
  }

  const client = await Client.create({
    name,
    contact,
    email,
    phone,
    address,
    category,
    status,
    ordersCount: 0,
    totalSales: 0,
  });

  return res.status(201).json(client);
});

module.exports = router;
