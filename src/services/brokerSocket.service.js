// brokerSocket.service.js
// Manages broker websocket clients and forwards ticks to frontend via socket.io rooms.

const { connectWebSocket } = require('./zerodha.service');
const logger = require('../utils/logger');

// store clients keyed by 'broker:userId'
const clients = new Map();

function _key(broker, userId) { return `${broker}:${userId}`; }

async function ensureClient(broker, userId, symbols = []) {
  const key = _key(broker, userId);
  if (clients.has(key)) return clients.get(key).client;
  // For now, only support 'zerodha'
  if (broker !== 'zerodha') throw new Error('Unsupported broker in demo');
  const client = await connectWebSocket({ userId, symbols });
  client.on('tick', (tick) => {
    const io = global._io;
    if (io) io.to(`user:${userId}`).emit('broker.tick', { broker, tick });
  });
  clients.set(key, { client, sockets: 0 });
  return client;
}

async function subscribeUserToSymbols(userId, socket, symbols = []) {
  const client = await ensureClient('zerodha', userId, symbols);
  symbols.forEach(s => client.subscribe(s));
  socket.join(`user:${userId}`);
  const key = _key('zerodha', userId);
  const entry = clients.get(key);
  entry.sockets += 1;
}

function unsubscribeSocket(userId, socket) {
  try {
    socket.leave(`user:${userId}`);
    const key = _key('zerodha', userId);
    const entry = clients.get(key);
    if (entry) {
      entry.sockets = Math.max(0, entry.sockets - 1);
      if (entry.sockets === 0) {
        entry.client.disconnect();
        clients.delete(key);
      }
    }
  } catch (e) {
    logger.error('unsubscribe error', e.message);
  }
}

module.exports = { subscribeUserToSymbols, unsubscribeSocket };
