const express = require('express');
const { Client, Order, Product, Sale } = require('../models');

const router = express.Router();

router.get('/', async (req, res) => {
  if (!['admin', 'gerencia', 'ventas', 'cobranza'].includes(req.user.role)) {
    return res.status(403).json({ message: 'No tienes permisos para consultar reportes' });
  }

  const [sales, clients, orders, products] = await Promise.all([
    Sale.findAll({ order: [['id', 'DESC']] }),
    Client.findAll(),
    Order.findAll(),
    Product.findAll(),
  ]);

  const totalSales = sales.reduce((total, sale) => total + Number(sale.total || 0), 0);
  const grossProfit = sales.reduce((total, sale) => total + Number(sale.grossProfit || 0), 0);
  const pendingCollections = sales
    .filter((sale) => sale.paymentStatus !== 'Pagado')
    .reduce((total, sale) => total + Number(sale.total || 0), 0);

  const byProduct = Object.values(sales.reduce((totals, sale) => ({
    ...totals,
    [sale.product]: {
      product: sale.product,
      quantity: (totals[sale.product]?.quantity || 0) + Number(sale.quantity || 0),
      total: (totals[sale.product]?.total || 0) + Number(sale.total || 0),
    },
  }), {})).sort((first, second) => second.total - first.total);

  const byClient = Object.values(sales.reduce((totals, sale) => ({
    ...totals,
    [sale.client]: {
      client: sale.client,
      count: (totals[sale.client]?.count || 0) + 1,
      total: (totals[sale.client]?.total || 0) + Number(sale.total || 0),
    },
  }), {})).sort((first, second) => second.total - first.total);

  const bySeller = Object.values(sales.reduce((totals, sale) => ({
    ...totals,
    [sale.seller]: {
      seller: sale.seller,
      count: (totals[sale.seller]?.count || 0) + 1,
      total: (totals[sale.seller]?.total || 0) + Number(sale.total || 0),
    },
  }), {})).sort((first, second) => second.total - first.total);

  return res.json({
    totals: {
      sales: totalSales,
      grossProfit,
      pendingCollections,
      clients: clients.length,
      orders: orders.length,
      products: products.length,
    },
    byProduct,
    byClient,
    bySeller,
  });
});

module.exports = router;
