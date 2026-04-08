import { useState } from "react";
import Sidebar from "../components/Sidebar/Sidebar";
import ChatWindow from "../components/ChatWindow/ChatWindow";
import "./ChatPage.css";

function ChatPage() {
    const [selectedChat, setSelectedChat] = useState(null);
    
    return (
        <div className="main-container" >
            <Sidebar setSelectedChat={setSelectedChat} />
            <hr className="breakline" />
            <ChatWindow selectedChat={selectedChat} />
        </div>
    );
}

export default ChatPage;