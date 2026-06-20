const { verifyToken } = require('../services/jwt.service');

const authMiddleware = (req, res, next) => {
  const authHeader = req.headers['authorization'];

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      error: 'Authorization header ausente o mal formado',
    });
  }

  const token = authHeader.split(' ')[1];

  try {
    req.user = verifyToken(token);
    next();
  } catch (err) {
    // Errores lógicos: flujo de seguridad esperado, NO se propagan a Sentry
    if (err.name === 'TokenExpiredError') {
      return res.status(401).json({ error: 'El token ha expirado' });
    }
    if (err.name === 'JsonWebTokenError') {
      return res.status(403).json({ error: 'Token inválido o algoritmo no permitido' });
    }
    return res.status(401).json({ error: 'Autenticación fallida' });
  }
};

module.exports = authMiddleware;
