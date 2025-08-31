// broker.controller.js - thin controllers so tests and logic live in services
const { setToken } = require('../storage/token.store');
const { syncTrades } = require('../services/sync.service');

// seed token for a user + broker (demo helper)
async function seedToken(req, res, next) {
  try {
    const { userId, broker, accessToken = 'access_demo', refreshToken = 'refresh_demo', ttlSeconds = 60 } = req.body;
    const expiresAt = new Date(Date.now() + Number(ttlSeconds) * 1000).toISOString();
    setToken(userId, broker, { accessToken, refreshToken, expiresAt });
    res.json({ ok: true, userId, broker, expiresAt });
  } catch (e) { next(e); }
}

// manual sync endpoint: triggers adapter fetch + normalization
async function sync(req, res, next) {
  try {
    const { userId, broker, since } = req.query;
    const trades = await syncTrades(userId, broker, { since });
    res.json({ count: trades.length, trades });
  } catch (e) { next(e); }
}

module.exports = { seedToken, sync };
