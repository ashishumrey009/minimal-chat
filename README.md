# 💬 Socket.IO Chat System Diagram

````text
       ┌───────────────────────────────┐
       │        CLIENT (Browser)       │
       │  HTML + JS + socket.io-client │
       └──────────────┬────────────────┘
                      │   ① Connect
                      ▼
          Persistent WebSocket Connection
                      ▲
                      │
       ┌──────────────┴────────────────┐
       │      SERVER (Node.js)         │
       │ Express + socket.io (Server)  │
       └──────────────┬────────────────┘
                      │
     ┌────────────────┼────────────────┐
     │                │                │
  ② User emits       │             ④ Server
     "chat" msg       │                │
     (socket.emit)    │                │
     │                │                │
     ▼                │                ▼
   ┌────────────────────────────────────────┐
   │  socket.on('chat', msg) → io.emit(msg) │
   └────────────────────────────────────────┘
                      │
                      ▼
      ⑤ All connected clients receive event
      → socket.on('chat', showMessage)
