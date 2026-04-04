function Sidebar({ setSelectedChat }) {
    const chats =[
        {id: "user1", name: "Rahul", type: "private"},
        {id: "user2", name: "Aman", type: "private"},
        {id: "group1", name: "Friends Group", type: "group"},
        
    ];

    return(

        <div style={{width: "25%", borderRight: "1px solid gray"}}>
            <h3>Chats</h3>

            {chats.map((chat) => (
                <div
                    key={chat.id}
                    onClick={() => setSelectedChat(chat)}
                    style={{padding: "10px", cursor: "pointer"}}>
                        {chat.name}
                    </div>
            ))}
        </div>
    );
}

export default Sidebar;