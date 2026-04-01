const { Mongoose } = require("mongoose");

const messageSchema = new mongoose.Schema({
    room: String,
    sender: String,
    message: String,
    timestamp: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model("Message", messageSchema);
