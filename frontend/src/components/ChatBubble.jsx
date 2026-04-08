
function ChatBubble() {
    return (
        <div className="messages-list">
            {messages.map((msg, i) => (
                <div
                    key={i}
                    className={`message ${msg.sender === "me" ? "sent" : "received"
                        }`}
                >
                    {msg.messages}
                </div>
            ))}
        </div>
    )
}