// Entry point: starts HTTP server and attaches socket.io
const http = require('http');
const app = require('./app');
const PORT = process.env.PORT || 4000;

const server = http.createServer(app);
const { attachSocket } = require('./socket');
attachSocket(server);

server.listen(PORT, () => console.log(`Server listening on http://localhost:${PORT}`));
