import "./Sidebar.css";

export default function Sidebar({
  sessions = [],
  currentSessionId,
  onNewChat,
  onSelectSession,
}) {
  return (
    <aside className="sidebar">
      <div className="sidebar__brand">
        <div className="sidebar__logo">O</div>
        <div>
          <h1>Ollama</h1>
          <p>Local AI Chat</p>
        </div>
      </div>

      <div className="sidebar__section">
        <div className="sidebar__section-title">New chat</div>
        <button className="sidebar__button" onClick={onNewChat}>
          + New chat
        </button>
      </div>

      <div className="sidebar__section">
        <div className="sidebar__section-title">Conversations</div>
        {sessions.length === 0 ? (
          <div className="sidebar__empty">No conversations yet.</div>
        ) : (
          sessions.map((session) => (
            <button
              key={session.id}
              className={`sidebar__history-item ${
                session.id === currentSessionId ? "active" : ""
              }`}
              onClick={() => onSelectSession(session.id)}
            >
              <span>{session.title}</span>
              <span className="sidebar__meta">
                {session.messages.length} messages
              </span>
            </button>
          ))
        )}
      </div>

      <div className="sidebar__footer">
        <div className="sidebar__label">Click a conversation to continue.</div>
      </div>
    </aside>
  );
}
