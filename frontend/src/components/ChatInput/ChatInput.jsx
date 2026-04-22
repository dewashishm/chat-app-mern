import { useState } from "react";
import socket from "../../services/socket";
import send_icon from "../../images/send-icon.png"
import "./ChatInput.css";

function ChatInput({ room, message, setMessage }) {

    const sendMessage = () => {
        if (!message) return;

        socket.emit("send_message", {
            room: roomId,
            message: message,
            sender: "user.username"
        });
        
        setMessage("");
        
    };

    return (
        <div className="main-input-layout">
            <input className="message-input-box" value={message}
            onChange={(e) => setMessage(e.target.value)}
            />
            <img src={send_icon} onClick={sendMessage} />
            </div>
    );
}

export default ChatInput;