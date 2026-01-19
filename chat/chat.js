const websocket = require('ws');

const server = new websocket.Server({ port: 8080 });

console.log("WebSocket server running on port 8080");

server.on('connection', (socket) => {
    console.log("New client connected");

    socket.send("Welcome to the WebSocket server!");

    // All incoming messages from clients
    socket.on('message', (message) => {
        // Fix: use toString()
        console.log('Received message:', message.toString());

        // Echo the message back to the client
        socket.send(`Echo: ${message}`);
    });

    // Handle client disconnection
    socket.on('close', () => {
        console.log("Client disconnected");
    });
});

// This will not run in a browser as-is (you need a client-side connection)
