const WebSocket = require("ws");
const wss = new WebSocket.Server({ port: 8080 });

console.log("Server WebSocket berjalan di ws://localhost:8080");

wss.on("connection", (ws) => {
  console.log("Pengguna terhubung");

  
  ws.on("message", (message) => {
    
    wss.clients.forEach((client) => {
      if (client !== ws && client.readyState === WebSocket.OPEN) {
        if (Buffer.isBuffer(message)) {
            
            message = message.toString("utf-8");
            console.log("Pesan dari klien:", message);
        }
        client.send(message);
      }
    });
  });

  ws.on("close", () => {
    console.log("Koneksi ditutup");
  });
});
