const requireRole = (...allowedRoles) => (req, res, next) => {
  if (!req.user || !allowedRoles.includes(req.user.role)) {
    return res.status(403).json({ message: 'No tienes permisos para esta accion' });
  }

  return next();
};

module.exports = requireRole;
