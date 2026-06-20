const Sentry = require('@sentry/node');

// Error operacional: simula fallo de conexión a BD, Sentry lo captura como crash 500
const serviceAlphaPrivate = (req, res, next) => {
  try {
    throw new Error('Conexión perdida con la BDD');
  } catch (err) {
    return next(err);
  }
};

// Captura explícita con tags y contexto extra (sin datos sensibles)
const serviceBetaPrivate = (req, res) => {
  try {
    throw new Error('Error interno en service-beta');
  } catch (err) {
    Sentry.captureException(err, {
      tags: {
        service: 'service-beta',
        endpoint: '/v1/service-beta/private',
      },
      extra: {
        user_id: req.user.sub,
        user_name: req.user.name,
      },
    });

    return res.status(500).json({
      error: 'Error interno del servidor en Service Beta',
      sentry_captured: true,
    });
  }
};

module.exports = { serviceAlphaPrivate, serviceBetaPrivate };
