const Message = require("../models/messageModel.js");

const socketHandler =(io) => {
    io.on("connection", (socket) => {
    console.log("User connected:", socket.id);
    
        //Join Room
        socket.on("join_room", (room) => {
            socket.join(room);
            console.log(`User joined room: ${room}`);
        });

        //Send Message
        
        socket.on("send_message", async ({ room, message, sender}) => {

            // save to database

            const newMessage = new Message({
                room,
                sender,
                message
            });

            await newMessage.save();

            // send to users
            io.to(room).emit("receive_message", newMessage);
        });
        

        socket.on("disconnect", () => {
            console.log("User disconnected:", socket.id);
            
        });
    });
};

module.exports = socketHandler;