// Express app: register routes and middlewares
const express = require('express');
const brokerRoutes = require('./routes/broker.routes');
const morgan = require('morgan');

const app = express();

app.use(express.json());
app.use(morgan('dev'));

// mount broker routes under /broker
app.use('/broker', brokerRoutes);

// basic health check
app.get('/health', (req, res) => res.json({ ok: true }));

// simple error handler (keeps responses consistent)
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err && err.stack ? err.stack : err);
  res.status(err.status || 500).json({ error: err.message || 'Internal Error' });
});

module.exports = app;
