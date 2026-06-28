import "./ChatWindow.css";
import Message from "../Message/Message";
import TypingIndicator from "../TypingIndicator/TypingIndicator";

export default function ChatWindow({ messages, loading, bottomRef }) {
  return (
    <div className="chat-window">
      {messages.length === 0 ? (
        <div className="empty-chat">👋 Start a conversation with Ollama</div>
      ) : (
        messages.map((message, index) => (
          <Message key={index} role={message.role} content={message.content} />
        ))
      )}

      {loading && (
        <div className="typing-wrapper">
          <TypingIndicator />
        </div>
      )}

      <div ref={bottomRef} />
    </div>
  );
}
