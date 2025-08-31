// sync.service.js - central sync orchestration
// Responsibilities:
// - Get valid token for user+broker
// - Call adapter.fetchTrades
// - Normalize trades
// - Return normalized trades

const { getToken, saveToken } = require('../storage/token.store');
const { normalizeTrade } = require('../normalizers/trade.normalizer');
const zerodhaAdapter = require('../adapters/zerodha.adapter');
const logger = require('../utils/logger');

async function getValidToken(userId, broker) {
  const record = getToken(userId, broker);
  if (!record) {
    const e = new Error('No token for user/broker');
    e.code = 'TOKEN_NOT_FOUND';
    throw e;
  }
  const expired = !record.expiresAt || new Date(record.expiresAt) <= new Date();
  if (!expired) return record;
  if (!record.refreshToken) {
    const e = new Error('Expired and no refresh token');
    e.code = 'TOKEN_EXPIRED';
    throw e;
  }
  const refreshed = await zerodhaAdapter.refreshToken({ refreshToken: record.refreshToken });
  saveToken(userId, broker, refreshed);
  return refreshed;
}

async function syncTrades(userId, broker, { since } = {}) {
  const token = await getValidToken(userId, broker);
  let raw;
  try {
    raw = await zerodhaAdapter.fetchTrades(token, { since });
  } catch (e) {
    if (e.code === 'INVALID_TOKEN') {
      const refreshed = await zerodhaAdapter.refreshToken({ refreshToken: token.refreshToken });
      saveToken(userId, broker, refreshed);
      raw = await zerodhaAdapter.fetchTrades(refreshed, { since });
    } else throw e;
  }
  if (!Array.isArray(raw) || raw.length === 0) return [];
  return raw.map(r => normalizeTrade({ userId, broker, raw: r }));
}

module.exports = { syncTrades, getValidToken };
