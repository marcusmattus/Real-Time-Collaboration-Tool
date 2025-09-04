const socket = io();
const editor = document.getElementById('editor');
let ignoreNext = false;

// Receive document updates
socket.on('document', (doc) => {
  ignoreNext = true;
  editor.value = doc;
});

// Send edits when user types
editor.addEventListener('input', () => {
  if (ignoreNext) {
    // Reset flag and do not emit to avoid loops
    ignoreNext = false;
    return;
  }
  socket.emit('edit', editor.value);
});