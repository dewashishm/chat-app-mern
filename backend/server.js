const socketHandler = require("./socket/socket");
const express = require("express");
const mongoose = require("mongoose");
const http = require("http");
const {Server} = require("socket.io");


const PORT = 5000;
const app = express();
const server = http.createServer(app);

const io = new Server(server, {
    cors: {origin: "*"}
});

socketHandler(io);
// io.on("connection", (socket) => {
//     console.log(`User Connected ${socket.id}`);
// });

mongoose.connect("mongodb://127.0.0.1:27017/chatApp")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log("DB Error:", err));

server.listen(PORT, () => console.log(`Server running on ${PORT}`));
