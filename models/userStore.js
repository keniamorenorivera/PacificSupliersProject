const bcrypt = require('bcryptjs');

let nextUserId = 2;

const users = [
  {
    id: 1,
    role: 'admin',
    passwordHash: bcrypt.hashSync(process.env.ADMIN_PASSWORD || 'admin123', 10),
    name: 'Administrador',
    email: 'admin@pacificsuppliers.mx',
    department: 'Direccion',
    permissions: ['Usuarios', 'Clientes', 'Pedidos', 'Inventario', 'Actividades'],
    lastAccess: '2026-05-21',
    createdAt: '2026-05-20',
    status: 'Activo',
  },
];

const toPublicUser = (user) => ({
  id: user.id,
  role: user.role,
  name: user.name,
  email: user.email,
  department: user.department,
  permissions: user.permissions,
  lastAccess: user.lastAccess,
  createdAt: user.createdAt,
  status: user.status,
});

const getUsers = () => users.map(toPublicUser);

const findUserByRole = (role) => users.find((user) => user.role === role);

const validateUserPassword = (user, password) => bcrypt.compareSync(password, user.passwordHash);

const getPermissionsByRole = (role) => {
  const normalizedRole = role.toLowerCase();

  if (normalizedRole === 'ventas') {
    return ['Clientes', 'Pedidos', 'Actividades'];
  }

  if (normalizedRole === 'inventario') {
    return ['Inventario', 'Pedidos'];
  }

  if (normalizedRole === 'operaciones') {
    return ['Pedidos', 'Inventario', 'Actividades'];
  }

  if (normalizedRole === 'compras') {
    return ['Inventario', 'Pedidos'];
  }

  if (normalizedRole === 'logistica') {
    return ['Pedidos', 'Inventario'];
  }

  if (normalizedRole === 'cobranza') {
    return ['Clientes', 'Pedidos'];
  }

  if (normalizedRole === 'gerencia') {
    return ['Dashboard', 'Clientes', 'Pedidos', 'Inventario', 'Actividades'];
  }

  if (normalizedRole === 'soporte') {
    return ['Dashboard', 'Usuarios'];
  }

  return ['Dashboard'];
};

const createUser = ({ name, role, password, email, department }) => {
  const user = {
    id: nextUserId,
    name,
    role,
    email,
    department,
    permissions: getPermissionsByRole(role),
    lastAccess: 'Sin acceso',
    createdAt: new Date().toISOString().slice(0, 10),
    passwordHash: bcrypt.hashSync(password, 10),
    status: 'Activo',
  };

  nextUserId += 1;
  users.push(user);

  return toPublicUser(user);
};

module.exports = {
  createUser,
  findUserByRole,
  getUsers,
  toPublicUser,
  validateUserPassword,
};
