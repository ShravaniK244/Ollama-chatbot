import "./Message.css";
import ReactMarkdown from "react-markdown";

export default function Message({ role, content }) {
  return (
    <div
      className={`message ${role === "user" ? "user-message" : "assistant-message"
        }`}
    >
      <div className="avatar">
        {role === "user" ? "👤" : "🤖"}
      </div>

      <div className="message-content">
        <ReactMarkdown>
          {content}
        </ReactMarkdown>
      </div>
    </div>
  );
}
