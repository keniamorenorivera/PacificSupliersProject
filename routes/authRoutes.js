const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { User } = require('../models');

const router = express.Router();

const toPublicUser = (user) => ({
  id: user.id,
  role: user.role,
  name: user.name,
  email: user.email,
  department: user.department,
  permissions: user.permissions,
  lastAccess: user.lastAccess,
  status: user.status,
});

router.get('/', (req, res) => {
  res.send('Ruta auth funcionando');
});

router.post('/login', async (req, res) => {
  const { role, password } = req.body;

  const user = await User.findOne({ where: { role } });

  if (!user || !bcrypt.compareSync(password, user.contrasena || user.passwordHash)) {
    return res.status(401).json({ message: 'Rol o contrasena incorrectos' });
  }

  await user.update({
    lastAccess: new Date().toISOString().slice(0, 10),
  });

  const publicUser = toPublicUser(user);

  const token = jwt.sign(
    {
      id: publicUser.id,
      role: publicUser.role,
      name: publicUser.name,
    },
    process.env.JWT_SECRET,
    { expiresIn: '8h' }
  );

  return res.json({
    token,
    user: publicUser,
  });
});

module.exports = router;
