const express = require('express');
const app = express();
const cors = require('cors');
const { Server } = require("socket.io");
const http = require('http');
const { log } = require('console');

app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);
  socket.on("join_room",(data)=>{
    socket.join(data);
    console.log(`user with ID: ${socket.id} join room: ${data}`);
  })
  socket.on("send_message",(data)=>{
    socket.to(data.room).emit("received_message"
,data)
  })
  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

server.listen(5000, () => {
  console.log("Server running on port 5000...");
});
