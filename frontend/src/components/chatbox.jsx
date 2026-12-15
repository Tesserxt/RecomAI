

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

        <div className="mainchat">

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