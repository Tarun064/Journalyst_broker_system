// Simple demo of how a frontend could subscribe to ticks using socket.io-client
// Run this with Node to simulate a client: `node scripts/demo-client.js`
const io = require('socket.io-client');
const socket = io('http://localhost:4000');

socket.on('connect', () => {
  console.log('connected', socket.id);
  socket.emit('subscribe', { userId: 'U1', symbols: ['INFY','AAPL'] });
});

socket.on('subscribed', (m) => console.log('subscribed:', m));
socket.on('broker.tick', (data) => console.log('tick:', data));
socket.on('disconnect', () => console.log('disconnected'));
