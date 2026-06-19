const { signToken } = require('../services/jwt.service');

// Base de usuarios simulada (sin base de datos)
const users = [
  { id: 1, name: 'Steve Molina', email: 'gsmolina2@espe.edu.ec', password: 'password123' },
  { id: 2, name: 'Admin ESPE', email: 'admin@espe.edu.ec', password: 'admin123' },
];

const login = (req, res) => {
  const { email, password } = req.body;

  const user = users.find((u) => u.email === email && u.password === password);

  if (!user) {
    return res.status(401).json({ error: 'Credenciales inválidas' });
  }

  const token = signToken(user);
  return res.json({ token });
};

module.exports = { login };
