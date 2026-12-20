const jwt = require('jsonwebtoken');
const { validateEnv } = require('../config/env');

const authenticate = (req, res, next) => {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({ status: 'error', message: 'Authentication required' });
  }

  const token = header.split(' ')[1];
  try {
    const { jwtSecret } = validateEnv();
    const decoded = jwt.verify(token, jwtSecret);
    req.user = decoded;
    return next();
  } catch {
    return res.status(401).json({ status: 'error', message: 'Invalid or expired token' });
  }
};

const authorize = (...roles) => (req, res, next) => {
  if (!req.user || !roles.includes(req.user.role)) {
    return res.status(403).json({ status: 'error', message: 'Forbidden: insufficient permissions' });
  }
  return next();
};

module.exports = { authenticate, authorize };
