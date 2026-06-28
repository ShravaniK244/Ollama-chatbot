import "./MessageInput.css";
import { Send } from "lucide-react";

export default function MessageInput({
  input,
  setInput,
  sendMessage,
  loading,
}) {
  return (
    <div className="input-container">
      <textarea
        className="chat-input"
        placeholder="Send a message..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
          }
        }}
        disabled={loading}
        rows={1}
      />

      <button
        className="send-button"
        onClick={sendMessage}
        disabled={loading}
        aria-label="Send message"
      >
        <Send size={18} />
      </button>
    </div>
  );
}
