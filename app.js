require('./instrument');
require('dotenv').config();
const Sentry = require('@sentry/node');
const express = require('express');
const authRoutes = require('./routes/auth.routes');
const servicesRoutes = require('./routes/services.routes');

const app = express();
app.use(express.json());

app.use('/v1/auth', authRoutes);
app.use('/v1', servicesRoutes);

Sentry.setupExpressErrorHandler(app);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
  console.log('Endpoints disponibles:');
  console.log('  POST /v1/auth/login');
  console.log('  GET  /v1/service-alpha/private  [protegido]');
  console.log('  GET  /v1/service-beta/private   [protegido]');
});
