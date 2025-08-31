// trade.normalizer.js
// Convert broker-specific trade object to canonical Trade shape
function normalizeTrade({ userId, broker, raw }) {
  if (broker !== 'zerodha') throw new Error('No normalizer for broker');
  const id = `${broker}:${raw.trade_id}`;
  return {
    id,
    userId,
    broker,
    externalTradeId: raw.trade_id,
    symbol: raw.tradingsymbol,
    side: raw.transaction_type === 'BUY' ? 'BUY' : 'SELL',
    quantity: Number(raw.quantity),
    avgPrice: Number(raw.average_price || raw.avgPrice || 0),
    currency: raw.currency || 'INR',
    executedAt: new Date(raw.timestamp).toISOString(),
    fees: raw.charges?.total || 0,
    raw
  };
}

module.exports = { normalizeTrade };
