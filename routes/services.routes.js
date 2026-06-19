const { Router } = require('express');
const authMiddleware = require('../middlewares/auth.middleware');
const { serviceAlphaPrivate, serviceBetaPrivate } = require('../controllers/services.controller');

const router = Router();

// Ambos endpoints validan el JWT de forma independiente (stateless)
router.get('/service-alpha/private', authMiddleware, serviceAlphaPrivate);
router.get('/service-beta/private', authMiddleware, serviceBetaPrivate);

module.exports = router;
