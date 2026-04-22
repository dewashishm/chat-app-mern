import { useEffect, useState } from "react";
import socket from "../../services/socket";
import ChatInput from "../ChatInput/ChatInput";
import dp_icon from "../../images/dp-icon.png"
import "./ChatWindow.css";

function ChatWindow({ selectedChat}) {
    const [messages, setMessages] = useState([]);
    const [message, setMessage] = useState("");

    useEffect(() => {
        if (!selectedChat) return;

        socket.emit("join_room", selectedChat.id);
        
        socket.on("receive_message", (data) => {
            if (data.room === selectedChat.id) {
                setMessages((prev) => [...prev, data]);
                
            }
        });
        
        return () => socket.off("receive_message");
    }, [selectedChat]);

    if (!selectedChat) return;

    return (
        <div className="main-window-layout">
            <div className="main-window-layout2">

                <img className="" src={dp_icon} alt="" srcset="" />
                <div className="username">{selectedChat.name}</div>
<<<<<<< HEAD
            </div> 
=======
            </div>
>>>>>>> 9f268192daaacb32da22aab73a940b0d5b08303b

            <div className="messages-container">
                <div className="messages-list">
                    {messages.map((msg, i) => (
                        <p key={i}>
                            <b>{msg.sender}: </b>
                            {msg.message}
                        </p>
                    ))}
                </div>
                <ChatInput room={selectedChat.id} message={message} setMessage={setMessage} />
            </div>


        </div>
    );
}

export default ChatWindow;