import { useEffect, useState } from "react";
import socket from "../services/socket";
import ChatInput from "./ChatInput";

function ChatWindow ({ selectedChat }) {
    const [messages, setMessages] = useState([]);

    useEffect(() => {
        if (!selectedChat) return;

        const roomId = [currentUser._id, selectedChat.id].sort().join("_");
        socket.emit("join_room", roomId);

        
        socket.on("receive_message", (data) => {
            if (data.room === selectedChat.id) {
                setMessages((prev) => [...prev, data]);

            }
        });

        return () => socket.off("receive_message");
    }, [selectedChat]);

    if (!selectedChat) return <div>Select a chat</div>;

    return(
        <div style={{width: "75%", padding: "10px"}}>
            <h3>{selectedChat.name}</h3>
            
            <div style={{height:"80", overflowY: "scroll"}}>
                {messages.map((msg,i)=> (
                    <p key={i}>
                        <b>{msg.sender}:</b>
                        {msg.messages}
                    </p>
                ))}
            </div>
            <ChatInput room={selectedChat.id} />
        </div>
    );
}

export default ChatWindow;