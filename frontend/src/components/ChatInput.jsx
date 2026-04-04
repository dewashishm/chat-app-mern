import { useState } from "react";
import socket from "../services/socket";

function ChatInput({ room }) {
    const [message, setMessage] = useState("");

    const sendMessage = () => {
        if (!message) return;

        socket.emit("send_message", {
            room,
            message,
            sender: "User"
        });

        setMessage("");
    };

    return (
        <div style={{ display: "flex"}}>
            <input value={message}
            onChange={(e) => setMessage(e.target.value)}
            style={{flex:1}}
            />
            <button onClick={sendMessage}>Send</button>
        </div>
    );
}

export default ChatInput;