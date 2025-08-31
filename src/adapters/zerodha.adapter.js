// zerodha.adapter.js
// This file simulates REST interactions you'd normally do against Kite Connect.
//
// When integrating real Kite, replace these functions with axios calls that:
//  - include api-key / access token headers
//  - handle status codes and rate limits
//
// The signatures are intentionally simple for the assessment.
const { toISO } = require('../utils/time');

async function refreshToken({ refreshToken }) {
  if (!refreshToken) throw new Error('Missing refresh token');
  // simulate issuing a new access token valid for 15 minutes
  const expiresAt = new Date(Date.now() + 15 * 60 * 1000);
  return { accessToken: `access_${Math.random().toString(36).slice(2)}`, refreshToken: `refresh_${Math.random().toString(36).slice(2)}`, expiresAt: toISO(expiresAt) };
}

async function fetchTrades(token, { since } = {}) {
  if (!token || !token.accessToken) {
    const err = new Error('Invalid token');
    err.code = 'INVALID_TOKEN';
    throw err;
  }

  const baseTime = since ? new Date(since).getTime() : Date.now() - 3600_000;
  return [
    { trade_id: 'ZTRD1001', tradingsymbol: 'INFY', transaction_type: 'BUY', quantity: 10, average_price: 1575.5, timestamp: new Date(baseTime + 60_000).toISOString(), charges: { total: 2.5 }, currency: 'INR' },
    { trade_id: 'ZTRD1002', tradingsymbol: 'INFY', transaction_type: 'SELL', quantity: 5, average_price: 1580.0, timestamp: new Date(baseTime + 5*60_000).toISOString(), charges: { total: 1.8 }, currency: 'INR' }
  ];
}

module.exports = { refreshToken, fetchTrades };
