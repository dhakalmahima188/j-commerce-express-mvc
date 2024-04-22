
createServer=require('http').createServer;
Server=require('socket.io').Server;

const httpServer = createServer();
const io = new Server(httpServer, {
  // options

});

io.on("connection", (socket) => {
  // ...
});

httpServer.listen(3000);