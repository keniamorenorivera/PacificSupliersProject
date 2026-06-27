const express = require('express');
const bcrypt = require('bcryptjs');
const { Op } = require('sequelize');
const { User } = require('../models');
const requireRole = require('../middleware/roleMiddleware');

const router = express.Router();

router.use(requireRole('admin'));

const getPermissionsByRole = (role) => {
  const normalizedRole = role.toLowerCase();

  if (normalizedRole === 'admin') return ['Dashboard', 'Usuarios', 'Clientes', 'Pedidos', 'Inventario', 'Actividades', 'Productos', 'Ventas', 'Reportes'];
  if (normalizedRole === 'ventas') return ['Dashboard', 'Clientes', 'Pedidos', 'Actividades', 'Ventas', 'Reportes'];
  if (normalizedRole === 'inventario') return ['Inventario', 'Pedidos', 'Productos'];
  if (normalizedRole === 'operaciones') return ['Pedidos', 'Inventario', 'Actividades'];
  if (normalizedRole === 'compras') return ['Inventario', 'Pedidos', 'Productos'];
  if (normalizedRole === 'logistica') return ['Pedidos', 'Inventario'];
  if (normalizedRole === 'cobranza') return ['Dashboard', 'Clientes', 'Pedidos', 'Ventas', 'Reportes'];
  if (normalizedRole === 'gerencia') return ['Dashboard', 'Clientes', 'Pedidos', 'Inventario', 'Actividades', 'Productos', 'Ventas', 'Reportes'];
  if (normalizedRole === 'soporte') return ['Dashboard', 'Usuarios'];

  return ['Dashboard'];
};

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

router.get('/', async (req, res) => {
  const users = await User.findAll({ order: [['id', 'ASC']] });
  res.json(users.map(toPublicUser));
});

router.post('/', async (req, res) => {
  const { name, role, password, email, department } = req.body;

  if (!name || !role || !password || !email || !department) {
    return res.status(400).json({
      message: 'Nombre, correo, departamento, rol y contrasena son requeridos',
    });
  }

  if (password.length < 6) {
    return res.status(400).json({ message: 'La contrasena debe tener al menos 6 caracteres' });
  }

  const existingUser = await User.findOne({ where: { role } });

  if (existingUser) {
    return res.status(409).json({ message: 'Ese rol ya existe' });
  }

  const user = await User.create({
    name,
    role,
    email,
    department,
    permissions: getPermissionsByRole(role),
    passwordHash: bcrypt.hashSync(password, 10),
    contrasena: bcrypt.hashSync(password, 10),
    status: 'Activo',
  });

  return res.status(201).json(toPublicUser(user));
});

router.put('/:id', async (req, res) => {
  const { name, role, password, email, department } = req.body;

  if (!name || !role || !email || !department) {
    return res.status(400).json({
      message: 'Nombre, correo, departamento y rol son requeridos',
    });
  }

  if (password && password.length < 6) {
    return res.status(400).json({ message: 'La contrasena debe tener al menos 6 caracteres' });
  }

  const user = await User.findByPk(req.params.id);

  if (!user) {
    return res.status(404).json({ message: 'Usuario no encontrado' });
  }

  const existingRole = await User.findOne({
    where: {
      role,
      id: { [Op.ne]: user.id },
    },
  });

  if (existingRole) {
    return res.status(409).json({ message: 'Ese rol ya existe' });
  }

  const existingEmail = await User.findOne({
    where: {
      email,
      id: { [Op.ne]: user.id },
    },
  });

  if (existingEmail) {
    return res.status(409).json({ message: 'Ese correo ya existe' });
  }

  const updates = {
    name,
    role,
    email,
    department,
    permissions: getPermissionsByRole(role),
  };

  if (password) {
    const passwordHash = bcrypt.hashSync(password, 10);
    updates.passwordHash = passwordHash;
    updates.contrasena = passwordHash;
  }

  await user.update(updates);

  return res.json(toPublicUser(user));
});

module.exports = router;
