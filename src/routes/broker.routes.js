// Simple router exposing seed-token and sync endpoints
const express = require('express');
const router = express.Router();
const brokerController = require('../controllers/broker.controller');

router.post('/seed-token', brokerController.seedToken);
router.get('/sync', brokerController.sync);

module.exports = router;
