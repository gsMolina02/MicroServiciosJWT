const jwt = require('jsonwebtoken');
const fs = require('fs');
const path = require('path');

const readKey = (envVar) => {
  const keyPath = process.env[envVar];
  if (!keyPath) return null;
  return fs.readFileSync(path.resolve(keyPath));
};

/**
 * Genera un JWT firmado con RS256 (asimétrico).
 * Payload: sub (id del usuario), name, exp (1 minuto desde ahora).
 */
const signToken = (user) => {
  const privateKey = readKey('PRIVATE_KEY_PATH');

  const payload = {
    sub: user.id,
    name: user.name,
    exp: Math.floor(Date.now() / 1000) + 60, // expira en 60 segundos
  };

  if (privateKey) {
    return jwt.sign(payload, privateKey, { algorithm: 'RS256' });
  }

  // Fallback HS256 solo si no hay llave privada configurada
  return jwt.sign(payload, process.env.JWT_SECRET || 'dev_secret', { algorithm: 'HS256' });
};

/**
 * Verifica y decodifica un JWT.
 * Usa la llave pública (RS256) si está configurada en .env.
 */
const verifyToken = (token) => {
  const publicKey = readKey('PUBLIC_KEY_PATH');

  if (publicKey) {
    return jwt.verify(token, publicKey, { algorithms: ['RS256'] });
  }

  return jwt.verify(token, process.env.JWT_SECRET || 'dev_secret', { algorithms: ['HS256'] });
};

module.exports = { signToken, verifyToken };
