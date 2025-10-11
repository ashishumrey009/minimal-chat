const express = require('express');
const http = require('http');
const app = express();
const server = http.createServer(app);
const port = 3000;
const path = require('path');
const { Server } = require('socket.io');
app.use(express.static(path.resolve('./public')));

app.get('/', (req, res) => {
  return res.sendFile('public/index.html');
});
const io = new Server(server);

app.use(express.static(path.join(__dirname, 'public')));

io.on('connection', socket => {
  console.log('connected', socket.id);

  socket.on('chat', msg => {
    io.emit('chat', { id: socket.id, text: String(msg).slice(0,500), ts: Date.now() });
  });

  socket.on('disconnect', () => console.log('disconnected', socket.id));
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log('listening on', PORT));