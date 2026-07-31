const isAuthenticated = (req, res, next) => {
  if (req.session && req.session.adminId) {
    return next();
  }
  return res.status(401).json({ success: false, message: 'Unauthorized. Please log in.' });
};

const isSuperAdmin = (req, res, next) => {
  if (req.session && req.session.adminRole === 'superadmin') {
    return next();
  }
  return res.status(403).json({ success: false, message: 'Forbidden. Super admin access required.' });
};

module.exports = { isAuthenticated, isSuperAdmin };
