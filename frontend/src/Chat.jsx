import { useEffect, useRef } from "react";
import ChatWindow from "./components/ChatWindow/ChatWindow";
import MessageInput from "./components/MessageInput/MessageInput";

export default function Chat({
  messages,
  input,
  setInput,
  sendMessage,
  loading,
  currentTitle,
}) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages, loading]);

  return (
    <section className="chat-screen">
      <div className="chat-panel">
        <div className="chat-panel__header">
          <div className="chat-panel__title">{currentTitle}</div>
          <p className="chat-panel__subtitle">
            Ask anything and get answers from your local Ollama model.
          </p>
        </div>

        <ChatWindow
          messages={messages}
          loading={loading}
          bottomRef={bottomRef}
        />

        <MessageInput
          input={input}
          setInput={setInput}
          sendMessage={sendMessage}
          loading={loading}
        />
      </div>
    </section>
  );
}
