import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const people = [
  { id: 1, name: "Teacher", main: true },
  { id: 2, name: "Arun Kumar" },
  { id: 3, name: "Priya S" },
  { id: 4, name: "Karthik R" },
];

export default function VideoRoom() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [mic, setMic] = useState(true);
  const [cam, setCam] = useState(true);
  const [sharing, setSharing] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, from: "Teacher", text: "Welcome everyone. We will start in a minute." },
  ]);
  const [text, setText] = useState("");

  const send = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setMessages([...messages, { id: Date.now(), from: user?.name || "You", text: text.trim() }]);
    setText("");
  };

  return (
    <div className="container" style={{ maxWidth: 1200 }}>
      <h2>Live class</h2>
      <div className="room">
        <div>
          <div className="stage">
            {people.map((p) => (
              <div key={p.id} className={p.main ? "tile main" : "tile"}>
                <div className="tile-avatar">{p.name.charAt(0)}</div>
                <span className="tile-name">{p.name}</span>
              </div>
            ))}
            {sharing && <div className="share-banner">You are sharing your screen</div>}
          </div>

          <div className="controls">
            <button className={mic ? "ctrl" : "ctrl off"} onClick={() => setMic(!mic)} title="Microphone">
              {mic ? "🎤" : "🔇"}
            </button>
            <button className={cam ? "ctrl" : "ctrl off"} onClick={() => setCam(!cam)} title="Camera">
              {cam ? "📷" : "🚫"}
            </button>
            <button className={sharing ? "ctrl active" : "ctrl"} onClick={() => setSharing(!sharing)} title="Share screen">
              🖥️
            </button>
            <button className="ctrl leave" onClick={() => navigate("/")} title="Leave class">
              ❌
            </button>
          </div>
          <p style={{ textAlign: "center", color: "var(--text-soft)", fontSize: 13 }}>
            Demo screen. Real video will connect later.
          </p>
        </div>

        <div className="card chat">
          <h3>Chat</h3>
          <div className="messages">
            {messages.map((m) => (
              <div key={m.id} className="msg">
                <strong>{m.from}</strong>
                <span>{m.text}</span>
              </div>
            ))}
          </div>
          <form onSubmit={send} className="chat-form">
            <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Type a message" />
            <button className="btn" type="submit">Send</button>
          </form>
        </div>
      </div>
    </div>
  );
}