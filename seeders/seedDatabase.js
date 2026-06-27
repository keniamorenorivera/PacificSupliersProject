require('dotenv').config();

const bcrypt = require('bcryptjs');
const sequelize = require('../config/database');
const {
  Activity,
  Client,
  InventoryItem,
  Order,
  Product,
  User,
} = require('../models');

const getPermissionsByRole = (role) => {
  const normalizedRole = role.toLowerCase();

  if (normalizedRole === 'admin') {
    return ['Dashboard', 'Usuarios', 'Clientes', 'Pedidos', 'Inventario', 'Actividades', 'Productos', 'Ventas', 'Reportes'];
  }

  if (normalizedRole === 'ventas') {
    return ['Dashboard', 'Clientes', 'Pedidos', 'Actividades', 'Ventas', 'Reportes'];
  }

  if (normalizedRole === 'inventario') {
    return ['Inventario', 'Pedidos', 'Productos'];
  }

  if (normalizedRole === 'operaciones') {
    return ['Pedidos', 'Inventario', 'Actividades'];
  }

  if (normalizedRole === 'compras') {
    return ['Inventario', 'Pedidos', 'Productos'];
  }

  if (normalizedRole === 'logistica') {
    return ['Pedidos', 'Inventario'];
  }

  if (normalizedRole === 'cobranza') {
    return ['Dashboard', 'Clientes', 'Pedidos', 'Ventas', 'Reportes'];
  }

  if (normalizedRole === 'gerencia') {
    return ['Dashboard', 'Clientes', 'Pedidos', 'Inventario', 'Actividades', 'Productos', 'Ventas', 'Reportes'];
  }

  if (normalizedRole === 'soporte') {
    return ['Dashboard', 'Usuarios'];
  }

  return ['Dashboard'];
};

const users = [
  {
    name: 'Administrador',
    role: 'admin',
    email: 'admin@pacificsuppliers.mx',
    department: 'Direccion',
    permissions: getPermissionsByRole('admin'),
    lastAccess: '2026-05-21',
    passwordHash: bcrypt.hashSync(process.env.ADMIN_PASSWORD || 'admin123', 10),
    contrasena: bcrypt.hashSync(process.env.ADMIN_PASSWORD || 'admin123', 10),
    status: 'Activo',
  },
];

const clients = [
  {
    name: 'Taqueria El Fogon',
    contact: 'Mario Lopez',
    email: 'compras@elfogon.mx',
    phone: '5512345678',
    address: 'Av. Insurgentes Sur 120, CDMX',
    category: 'Restaurante',
    status: 'Activo',
    ordersCount: 18,
    lastOrderDate: '2026-05-18',
    totalSales: 184500,
  },
  {
    name: 'Sushi House',
    contact: 'Ana Martinez',
    email: 'admin@sushihouse.mx',
    phone: '5588889999',
    address: 'Calle Japon 45, CDMX',
    category: 'Restaurante',
    status: 'Prospecto',
    ordersCount: 4,
    lastOrderDate: '2026-05-12',
    totalSales: 32900,
  },
  {
    name: 'La Terraza',
    contact: 'Sofia Ramirez',
    email: 'pedidos@laterraza.mx',
    phone: '5556781234',
    address: 'Blvd. Miguel Aleman 88, Toluca',
    category: 'Hotel',
    status: 'Activo',
    ordersCount: 9,
    lastOrderDate: '2026-05-15',
    totalSales: 87300,
  },
];

const products = [
  {
    sku: 'CAM-PAC-001',
    name: 'Camaron pacotilla',
    category: 'Mariscos',
    unit: 'kg',
    salePrice: 245,
    unitCost: 185,
    supplier: 'Pacific Seafoods',
    status: 'Activo',
    description: 'Camaron pacotilla limpio para restaurantes y cocinas industriales.',
  },
  {
    sku: 'SAL-FRE-002',
    name: 'Salmon fresco',
    category: 'Pescados',
    unit: 'kg',
    salePrice: 390,
    unitCost: 310,
    supplier: 'Norte Azul',
    status: 'Activo',
    description: 'Salmon fresco para sushi, parrilla y preparaciones premium.',
  },
  {
    sku: 'ATU-PRE-003',
    name: 'Atun premium',
    category: 'Pescados',
    unit: 'kg',
    salePrice: 520,
    unitCost: 420,
    supplier: 'Pacific Seafoods',
    status: 'Activo',
    description: 'Atun premium con calidad para cortes finos y restaurantes especializados.',
  },
  {
    sku: 'PUL-COC-004',
    name: 'Pulpo cocido',
    category: 'Mariscos',
    unit: 'kg',
    salePrice: 340,
    unitCost: 260,
    supplier: 'Costa Mayorista',
    status: 'Activo',
    description: 'Pulpo cocido listo para porcionar y preparar en cocina.',
  },
  {
    sku: 'FIL-BLA-005',
    name: 'Filete blanco',
    category: 'Pescados',
    unit: 'kg',
    salePrice: 210,
    unitCost: 155,
    supplier: 'Costa Mayorista',
    status: 'Activo',
    description: 'Filete blanco versatil para menu diario, empanizado o plancha.',
  },
];

const inventoryItems = [
  {
    product: 'Camaron pacotilla',
    category: 'Mariscos',
    stock: 42,
    minStock: 20,
    unit: 'kg',
    unitCost: 185,
    supplier: 'Pacific Seafoods',
    location: 'Camara fria A',
    lot: 'CAM-0526-A',
    expirationDate: '2026-05-27',
    status: 'Disponible',
  },
  {
    product: 'Salmon fresco',
    category: 'Pescados',
    stock: 18,
    minStock: 25,
    unit: 'kg',
    unitCost: 310,
    supplier: 'Norte Azul',
    location: 'Camara fria B',
    lot: 'SAL-0526-B',
    expirationDate: '2026-05-24',
    status: 'Bajo',
  },
  {
    product: 'Atun premium',
    category: 'Pescados',
    stock: 30,
    minStock: 15,
    unit: 'kg',
    unitCost: 420,
    supplier: 'Pacific Seafoods',
    location: 'Camara fria A',
    lot: 'ATU-0526-C',
    expirationDate: '2026-05-26',
    status: 'Disponible',
  },
  {
    product: 'Pulpo cocido',
    category: 'Mariscos',
    stock: 9,
    minStock: 12,
    unit: 'kg',
    unitCost: 260,
    supplier: 'Costa Mayorista',
    location: 'Camara fria C',
    lot: 'PUL-0526-D',
    expirationDate: '2026-05-23',
    status: 'Bajo',
  },
];

const activities = [
  {
    title: 'Llamar a Taqueria El Fogon',
    client: 'Taqueria El Fogon',
    owner: 'Ventas',
    dueDate: '2026-05-21',
    dueTime: '10:30',
    channel: 'Telefono',
    priority: 'Alta',
    status: 'Pendiente',
    nextStep: 'Confirmar volumen de mariscos para el fin de semana.',
  },
  {
    title: 'Enviar catalogo actualizado',
    client: 'Sushi House',
    owner: 'Compras',
    dueDate: '2026-05-22',
    dueTime: '12:00',
    channel: 'Correo',
    priority: 'Media',
    status: 'En proceso',
    nextStep: 'Incluir precios de salmon, atun y camaron.',
  },
  {
    title: 'Confirmar pedido semanal',
    client: 'La Terraza',
    owner: 'Operaciones',
    dueDate: '2026-05-23',
    dueTime: '09:00',
    channel: 'WhatsApp',
    priority: 'Alta',
    status: 'Programado',
    nextStep: 'Validar horario de entrega y metodo de pago.',
  },
];

const orders = [
  {
    folio: 'P-1001',
    client: 'Taqueria El Fogon',
    contact: 'Mario Lopez',
    createdAtDate: '2026-05-20',
    deliveryDate: '2026-05-21',
    deliveryWindow: '10:00 - 12:00',
    total: 18450,
    paymentStatus: 'Pendiente',
    status: 'Preparando',
    priority: 'Alta',
    owner: 'Operaciones',
    items: ['Camaron pacotilla 12 kg', 'Pulpo cocido 8 kg', 'Filete blanco 10 kg'],
    notes: 'Entregar por acceso de proveedores y confirmar recepcion con cocina.',
  },
  {
    folio: 'P-1002',
    client: 'Sushi House',
    contact: 'Ana Martinez',
    createdAtDate: '2026-05-20',
    deliveryDate: '2026-05-21',
    deliveryWindow: '13:00 - 15:00',
    total: 32900,
    paymentStatus: 'Pagado',
    status: 'En ruta',
    priority: 'Media',
    owner: 'Logistica',
    items: ['Salmon fresco 18 kg', 'Atun premium 10 kg', 'Camaron U12 6 kg'],
    notes: 'Pedido con cadena fria prioritaria. Revisar temperatura al cargar.',
  },
  {
    folio: 'P-1003',
    client: 'La Terraza',
    contact: 'Sofia Ramirez',
    createdAtDate: '2026-05-19',
    deliveryDate: '2026-05-22',
    deliveryWindow: '09:00 - 11:00',
    total: 12300,
    paymentStatus: 'Credito',
    status: 'Pendiente',
    priority: 'Baja',
    owner: 'Ventas',
    items: ['Filete blanco 15 kg', 'Camaron pacotilla 5 kg'],
    notes: 'Esperando confirmacion de orden de compra antes de preparar.',
  },
];

const seedDatabase = async () => {
  await sequelize.sync();

  await Promise.all(users.map((user) => User.findOrCreate({
    where: { role: user.role },
    defaults: user,
  })));

  await Promise.all(clients.map((client) => Client.findOrCreate({
    where: { email: client.email },
    defaults: client,
  })));

  await Promise.all(products.map((product) => Product.findOrCreate({
    where: { sku: product.sku },
    defaults: product,
  })));

  await Promise.all(inventoryItems.map((item) => InventoryItem.findOrCreate({
    where: { lot: item.lot },
    defaults: item,
  })));

  await Promise.all(activities.map((activity) => Activity.findOrCreate({
    where: { title: activity.title, client: activity.client },
    defaults: activity,
  })));

  await Promise.all(orders.map((order) => Order.findOrCreate({
    where: { folio: order.folio },
    defaults: order,
  })));
};

if (require.main === module) {
  seedDatabase()
    .then(() => {
      console.log('Base de datos sincronizada y datos iniciales insertados.');
      return sequelize.close();
    })
    .catch((error) => {
      console.error(error);
      return sequelize.close().finally(() => process.exit(1));
    });
}

module.exports = seedDatabase;
