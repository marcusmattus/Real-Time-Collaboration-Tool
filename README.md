# Real‑Time Collaboration Tool

This project demonstrates a basic **real‑time collaborative editor**.  The concept is inspired by tools like Google Docs and draws on the idea of creating a text editor interface with WebSocket communication, real‑time data synchronisation and conflict resolution【191241741022925†L205-L222】.  Here, a shared document is kept in memory and changes are broadcast to all connected clients.

## Features

* **WebSocket server** – a Socket.IO server transmits updates between clients【191241741022925†L212-L213】.
* **Shared document** – a single text buffer is shared across all users; edits update the buffer and are broadcast to others【191241741022925†L212-L214】.
* **Automatic synchronisation** – when a user connects they receive the current document state, ensuring everyone is in sync【191241741022925†L212-L214】.

## Getting started

1. Install dependencies: `npm install`.
2. Start the server: `npm start`.
3. Open `http://localhost:3000` in multiple browser windows and observe the synchronisation.

## Ideas for improvement

* Implement conflict resolution algorithms (e.g. Operational Transformation or CRDTs)【191241741022925†L211-L214】.
* Add user roles (editor/viewer) and chat functionality.
* Persist document history and implement version control【191241741022925†L216-L222】.

This project is a starting point for exploring real‑time communication and collaborative editing.