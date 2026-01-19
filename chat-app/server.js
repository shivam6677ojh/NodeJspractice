const express = require('express');
const http = require('http');
const path = require('path');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Serve static files from the current directory
app.use(express.static(__dirname));

// Serve main page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Socket connection
io.on('connection', (socket) => {

    console.log("User connected:", socket.id);

    socket.on('chatMessage', (msg) => {
        console.log("Message:", msg);

        // Broadcast message to all clients
        io.emit('chatMessage', {
            user: socket.id,
            text: msg
        });
    });

    socket.on('disconnect', () => {
        console.log("User Disconnected:", socket.id);
    });

});

// Start server
server.listen(3200, () => {
    console.log("Server is running on port 3200");
});