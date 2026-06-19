const serviceAlphaPrivate = (req, res) => {
  return res.json({
    service: 'service-alpha',
    message: 'Acceso concedido al endpoint privado de Service Alpha',
    authenticated_user: req.user,
    timestamp: new Date().toISOString(),
  });
};

const serviceBetaPrivate = (req, res) => {
  return res.json({
    service: 'service-beta',
    message: 'Acceso concedido al endpoint privado de Service Beta',
    authenticated_user: req.user,
    timestamp: new Date().toISOString(),
  });
};

module.exports = { serviceAlphaPrivate, serviceBetaPrivate };
