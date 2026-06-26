import "./ChatWindow.css";
import Message from "../Message/Message";

export default function ChatWindow({ messages, bottomRef }) {
  return (
    <div className="chat-window">
      {messages.length === 0 ? (
        <div className="empty-chat">
          👋 Start a conversation with Ollama
        </div>
      ) : (
        messages.map((message, index) => (
          <Message
            key={index}
            role={message.role}
            content={message.content}
          />
        ))
      )}

      <div ref={bottomRef}></div>
    </div>
  );
}
