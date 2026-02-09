const { Server } = require("socket.io");

const io = new Server(5000, {
  cors: {
    origin: "*",
  },
});

io.on("connection", (socket) => {
  console.log("CONNECTED:", socket.id);
  socket.on('disconnect', () => {
        console.log('User disconnected:', socket.id);
    });
});
