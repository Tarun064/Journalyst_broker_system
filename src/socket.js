// socket.js - sets up socket.io and exports attachSocket(server)
// We keep this thin so the rest of the code can emit to rooms easily (global._io used for demo)

const { Server } = require('socket.io');
const { subscribeUserToSymbols } = require('./services/brokerSocket.service');
const logger = require('./utils/logger');

function attachSocket(server) {
  const io = new Server(server, { cors: { origin: '*' } });
  // Expose globally for simple emission from services (okay for small demos)
  global._io = io;

  io.on('connection', (socket) => {
    logger.info('Client connected', socket.id);

    socket.on('subscribe', async (payload) => {
      try {
        const { userId, symbols } = payload || {};
        if (!userId) {
          socket.emit('error', { message: 'userId required' });
          return;
        }
        await subscribeUserToSymbols(userId, socket, symbols || []);
        socket.emit('subscribed', { ok: true });
      } catch (e) {
        socket.emit('error', { message: e.message });
      }
    });

    socket.on('disconnect', () => {
      logger.info('Socket disconnected', socket.id);
    });
  });

  return io;
}

module.exports = { attachSocket };
