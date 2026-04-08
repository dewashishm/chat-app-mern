import dp_icon from "../../images/dp-icon.png"
import "./Sidebar.css";


function Sidebar({ setSelectedChat }) {
    const chats =[
        {id: "user1", name: "Rahul", type: "private"},
        {id: "user2", name: "Aman", type: "private"},
        {id: "group1", name: "Friends Group", type: "group"},
        
    ];

    return(
        <div className="main-layout">
            <h3 className="header">Messages</h3>

            {chats.map((chat) => (
                <div
                className="chat-list"
                key={chat.id}
                onClick={() => setSelectedChat(chat)}
                style={{ cursor: "pointer"}}
                >
                    <img src={dp_icon} alt="" srcset="" />
                    {chat.name}
                </div>
            ))}
        </div>
    );
}

export default Sidebar;