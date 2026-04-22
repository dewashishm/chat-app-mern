const socketHandler = require("./socket/socket");
const express = require("express");
const mongoose = require("mongoose");
const http = require("http");
const {Server} = require("socket.io");
<<<<<<< HEAD
const userRoutes = require("./routes/userRoutes");
const authRoutes = require("./routes/authRoutes");
const cors = require("cors");

const PORT = 5000;

=======


const PORT = 5000;
>>>>>>> 9f268192daaacb32da22aab73a940b0d5b08303b
const app = express();
const server = http.createServer(app);

const io = new Server(server, {
    cors: {origin: "*"}
});

socketHandler(io);
<<<<<<< HEAD

app.use(cors({
    origin: "http://localhost:5173", 
    methods: ["GET", "POST"],
    credentials: true
}));
app.use(express.json());
app.use("/api", userRoutes);
app.use("/api", authRoutes)

console.log("userRoutes:", typeof userRoutes);
console.log("authRoutes:", typeof authRoutes);
=======
// io.on("connection", (socket) => {
//     console.log(`User Connected ${socket.id}`);
// });
>>>>>>> 9f268192daaacb32da22aab73a940b0d5b08303b

mongoose.connect("mongodb://127.0.0.1:27017/chatApp")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log("DB Error:", err));

server.listen(PORT, () => console.log(`Server running on ${PORT}`));
