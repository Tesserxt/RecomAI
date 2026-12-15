.main {
    width: 350px;
    height: 450px;
    background: #1e1e1e;
    color: white;
    border-radius: 12px;
    display: flex;
    flex-direction: column;
    padding: 15px;
}

.header {
    padding: 15px;
    background: #111;
    color: white;
}

.header h3 {
    margin-bottom: 4px;
}

.online {
    font-size: 12px;
    color: #9cff9c;
}

.messages {
    flex: 1;
    padding: 15px;
    overflow-y: auto;
}

.message {
    max-width: 75%;
    padding: 10px 14px;
    border-radius: 15px;
    margin-bottom: 10px;
    line-height: 1.4;
}

.received {
    background: #eee;
    margin-right: auto;
}

.sent {
    background: #111;
    color: white;
    margin-left: auto;
}

.input-area {
    display: flex;
    padding: 10px;
    border-top: 1px solid #ddd;
    gap: 8px;
}

.input-area input {
    flex: 1;
    padding: 12px;
    border: 1px solid #ddd;
    border-radius: 20px;
    outline: none;
}

.input-area button {
    width: 45px;
    border: none;
    border-radius: 50%;
    background: #111;
    color: white;
    font-size: 18px;
}

























import "../css/chatbox.css";

function ChatBox() {


    function sendMessage() {

        const input = document.getElementById("messageInput");
        const text = input.value.trim();

        if (text === "") {
            return;
        }

        const message = document.createElement("div");

        message.className = "message sent";
        message.textContent = text;

        document.getElementById("messages").appendChild(message);

        input.value = "";

        document.getElementById("messages").scrollTop =
            document.getElementById("messages").scrollHeight;
    }
    return (

        <div className="main">

            <div className="aii"><h2>ai assistant</h2></div>


            <div className="header">
                <h3>Alex</h3>
                <span class="online">● Online</span>
            </div>

            <div className="messages" id="messages">

                <div class="message received">
                    Hey! How are you?
                </div>

                <div className="message sent">
                    I'm good! What about you?
                </div>

                <div className="message received">
                    I'm doing great 👍
                </div>

            </div>

            <div className="input-area">

                <input
                    type="text"
                    id="messageInput"
                    placeholder="Type a message..."
                />

                <button onClick={sendMessage}>➤</button>

            </div>

        </div>

    )
}

export default ChatBox;