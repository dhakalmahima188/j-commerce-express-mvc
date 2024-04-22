const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
const express = require('express');  // Assuming you are using Express

const app = express();
app.use(cors());  // Enable CORS for all routes

// Create an HTTP server
// const server = http.createServer((app,res, req) => {
//     res.writeHead(200, {'Content-Type': 'text/plain'});
//     res.end('Hello World from server\n');
// })

const server = http.createServer(app);


// Attach socket.io to the server
const io = socketIo(server, {
    cors: {
        origin: "*",  // Allow all origins
        methods: ["GET", "POST"]  // Allowed methods
    }
});

// Existing Socket.IO setup
io.on('connection', (socket) => {
    console.log('From Socket IO connection');
    socket.emit("msgID",{
        "name":"mahima",
        "id":"01"
    });

    socket.on('disconnect', () => {
        console.log('Client disconnected');
    });
});

// Optional: Serve your HTML file through Express
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/client.html');
});

// Start the server
server.listen(3003, () => {
    console.log('Server is running on http://localhost:3003');
});
