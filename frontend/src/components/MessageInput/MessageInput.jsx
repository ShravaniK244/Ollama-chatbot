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
      <input
        className="chat-input"
        type="text"
        placeholder="Message Ollama..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            sendMessage();
          }
        }}
        disabled={loading}
      />

      <button
        className="send-button"
        onClick={sendMessage}
        disabled={loading}
      >
        <Send size={18} />
      </button>
    </div>
  );
}
