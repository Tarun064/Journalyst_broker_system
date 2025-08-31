# Broker Sync App (Submission-ready)

This is a clean, human-written Node.js backend project that demonstrates:
- Broker adapter pattern (Zerodha simulated)
- Trade normalization
- Token handling (in-memory)
- WebSocket simulation for real-time ticks and socket.io rebroadcast to frontend clients
- Clean folder structure and readable code suitable for explanation in interviews

Run:
```
npm install
npm start
```

Endpoints:
- `POST /broker/seed-token` - seed token for user/broker
- `GET  /broker/sync?userId=U1&broker=zerodha` - manual sync trades (normalized)
- Socket.io: connect and `emit('subscribe', { userId, symbols })` to receive `broker.tick` events

Notes:
- This project uses a simulated Zerodha adapter so you can run it without API keys.
- To integrate real Kite Connect, replace the adapter and websocket client in `src/adapters/` and `src/services/zerodha.service.js`.
