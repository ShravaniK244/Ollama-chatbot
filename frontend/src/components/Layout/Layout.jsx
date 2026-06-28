import { useState } from "react";
import Header from "../Header/Header";
import Sidebar from "../Sidebar/Sidebar";
import Chat from "../../Chat";

import "./Layout.css";

const createSession = (id) => ({
  id,
  title: `New chat ${id}`,
  messages: [],
});

export default function Layout() {
  const [sessions, setSessions] = useState([createSession(1)]);
  const [currentSessionId, setCurrentSessionId] = useState(1);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [connected, setConnected] = useState(true);

  const currentSession = sessions.find(
    (session) => session.id === currentSessionId,
  );

  const handleNewChat = () => {
    if (loading) return;
    const nextId = sessions.length + 1;
    const nextSession = createSession(nextId);
    setSessions((prev) => [nextSession, ...prev]);
    setCurrentSessionId(nextId);
    setInput("");
  };

  const handleSelectSession = (sessionId) => {
    if (loading) return;
    setCurrentSessionId(sessionId);
    setInput("");
  };

  const updateSessionMessages = (sessionId, messages) => {
    setSessions((prev) =>
      prev.map((session) =>
        session.id === sessionId ? { ...session, messages } : session,
      ),
    );
  };

  async function sendMessage() {
    if (!input.trim() || loading || !currentSession) return;

    const initialMessages = [
      ...currentSession.messages,
      { role: "user", content: input.trim() },
    ];

    updateSessionMessages(currentSessionId, initialMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("http://localhost:3000/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: initialMessages }),
      });

      if (!res.ok) {
        throw new Error("Failed to contact backend");
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let botReply = "";

      updateSessionMessages(currentSessionId, [
        ...initialMessages,
        { role: "assistant", content: "" },
      ]);

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        botReply += decoder.decode(value, { stream: true });
        updateSessionMessages(currentSessionId, [
          ...initialMessages,
          { role: "assistant", content: botReply },
        ]);
      }

      setConnected(true);
    } catch (error) {
      console.error(error);
      setConnected(false);
      updateSessionMessages(currentSessionId, [
        ...initialMessages,
        {
          role: "assistant",
          content:
            "❌ Unable to connect to the backend. Please check your server.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="layout">
      <Sidebar
        sessions={sessions}
        currentSessionId={currentSessionId}
        onNewChat={handleNewChat}
        onSelectSession={handleSelectSession}
      />

      <main className="main-area">
        <Header online={connected} />
        <Chat
          messages={currentSession?.messages ?? []}
          input={input}
          setInput={setInput}
          sendMessage={sendMessage}
          loading={loading}
          currentTitle={currentSession?.title ?? "New chat"}
        />
      </main>
    </div>
  );
}
