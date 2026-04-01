import { useEffect, useState } from "react";
import socket from "../services/socket";

function ChatPage() {
    const [message, setMessage] = useState("");
    const [chat, setChat] = useState([]);
    const [room, setRoom] = useState("room1");

    //join room

    useEffect(() => {
        socket.emit("join_room", room);
    }, [room]);

    // receive messages

    useEffect(() => {
        socket.on("receive_message", (data) => {
            setChat((prev) => [...prev, data]);
        })

        return () => socket.off("receive_message");
    }, []);

    // send message
    const sendMessage = () => {
        if (message.trim() === "") return;

        const msgData = {
            room,
            messsage,
            sender: "User1"
        };

        socket.emit("send_message", msgData);
        setMessage("");
    };

    return (
        <div>
            <h2>Chat Room</h2>

            <div style={{ border: "1px solid black", height: "300px"}}></div>
            
        </div>
    )
}