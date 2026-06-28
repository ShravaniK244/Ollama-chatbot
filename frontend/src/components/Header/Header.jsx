import "./Header.css";
import { Bot } from "lucide-react";

export default function Header({ online }) {
  return (
    <header className="header">
      <div className="logo">
        <Bot size={28} />
        <div>
          <h2>Ollama Chat</h2>
          <span>Local AI Assistant</span>
        </div>
      </div>

      <div className="status">
        <span className={`dot ${online ? "online" : "offline"}`} />
        {online ? "Connected" : "Offline"}
      </div>
    </header>
  );
}
