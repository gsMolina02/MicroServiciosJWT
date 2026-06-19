const { verifyToken } = require('../services/jwt.service');

const authMiddleware = (req, res, next) => {
  const authHeader = req.headers['authorization'];

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      error: 'Authorization header ausente o mal formado',
    });
  }

  const token = authHeader.split(' ')[1];
  req.user = verifyToken(token);
  next();
};

module.exports = authMiddleware;
