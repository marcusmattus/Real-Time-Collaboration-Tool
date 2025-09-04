const express = require('express');
const http = require('http');
const socketIo = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

const PORT = process.env.PORT || 3000;

app.use(express.static('frontend'));

// Shared document state
let doc = '';

io.on('connection', (socket) => {
  // Send the current document to the newly connected client
  socket.emit('document', doc);

  // Listen for edits
  socket.on('edit', (newDoc) => {
    doc = newDoc;
    // Broadcast updated document to all clients except the sender
    socket.broadcast.emit('document', doc);
  });
});

server.listen(PORT, () => {
  console.log(`Real-Time Collaboration server running on port ${PORT}`);
});