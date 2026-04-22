// const Message = require("../models/messageModel.js");

// const socketHandler =(io) => {
//     io.on("connection", (socket) => {
//     console.log("User connected:", socket.id);
    
//         //Join Room
//         socket.on("join_room", (room) => {
//             socket.join(room);
//             console.log(`User joined room: ${room}`);
//         });

//         //Send Message
        
//         socket.on("send_message", async (data) => {
//                 console.log("Message received from frontend:", data);
//             // save to database
            
//             const {room,message,sender} = data;

//             const newMessage = new Message({
//                 room,
//                 sender,
//                 message
//             });

//             await newMessage.save();

//             // send to users
//             io.emit("receive_message", newMessage);
//         });
        

//         socket.on("disconnect", () => {
//             console.log("User disconnected:", socket.id);
            
//         });
//     });
// };

// module.exports = socketHandler;