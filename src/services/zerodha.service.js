// zerodha.service.js
// Orchestrates the adapter + simulated websocket client. Keeps surface area small.

const EventEmitter = require('events');
const adapter = require('../adapters/zerodha.adapter');
const logger = require('../utils/logger');

// Very small WS client simulation. Emits 'tick' events periodically.
class SimulatedZerodhaClient extends EventEmitter {
  constructor({ userId, symbols = [] } = {}) {
    super();
    this.userId = userId;
    this.symbols = Array.from(new Set(symbols || []));
    this._timer = null;
    this.connected = false;
  }

  connect() {
    setTimeout(() => {
      this.connected = true;
      logger.info(`SimulatedZerodhaClient connected for user=${this.userId}`);
      this.emit('open');
      this._timer = setInterval(() => this._tick(), 2000);
    }, 200);
  }

  _tick() {
    const symbol = this.symbols.length ? this.symbols[Math.floor(Math.random()*this.symbols.length)] : 'INFY';
    const tick = { symbol, lastPrice: +(1500 + Math.random()*200).toFixed(2), timestamp: new Date().toISOString() };
    this.emit('tick', tick);
  }

  subscribe(symbol) {
    if (!this.symbols.includes(symbol)) this.symbols.push(symbol);
    logger.info(`Subscribed to ${symbol} (user=${this.userId})`);
  }

  disconnect() {
    clearInterval(this._timer);
    this.connected = false;
    this.emit('close');
  }
}

async function connectWebSocket({ userId, symbols }) {
  const client = new SimulatedZerodhaClient({ userId, symbols });
  client.connect();
  return client;
}

async function fetchTrades(token, opts) {
  return adapter.fetchTrades(token, opts);
}

module.exports = { connectWebSocket, fetchTrades };
