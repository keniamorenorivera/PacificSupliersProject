let nextClientId = 4;

const clients = [
  {
    id: 1,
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
    id: 2,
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
    id: 3,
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

const getClients = () => clients;

const createClient = ({ name, contact, email, phone, address, category, status }) => {
  const client = {
    id: nextClientId,
    name,
    contact,
    email,
    phone,
    address,
    category,
    status,
    ordersCount: 0,
    lastOrderDate: null,
    totalSales: 0,
  };

  nextClientId += 1;
  clients.push(client);

  return client;
};

module.exports = {
  createClient,
  getClients,
};
