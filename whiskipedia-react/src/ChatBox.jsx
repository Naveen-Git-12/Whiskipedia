import React, { useState } from "react";

function ChatBox({ onClose }) {
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hey 👋! Ask me any doubts about your recipe." },
  ]);
  const [input, setInput] = useState("");

  const sendMessage = async () => {
    if (!input.trim()) return;

    const newMessages = [...messages, { sender: "user", text: input }];
    setMessages(newMessages);
    setInput("");

    // Simulate AI response (replace with backend later if needed)
    const handleSend = async () => {
  if (!input.trim()) return;

  const newMessages = [...messages, { sender: "user", text: input }];
  setMessages(newMessages);

  try {
    const res = await fetch("http://127.0.0.1:5000/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: input }),
    });
    const data = await res.json();

    setMessages((prev) => [
      ...prev,
      { sender: "bot", text: data.reply || "Hmm, no response 🤔" },
    ]);
  } catch (err) {
    setMessages((prev) => [
      ...prev,
      { sender: "bot", text: "⚠️ Error talking to AI" },
    ]);
  }

  setInput("");
};

  };

  return (
    <div
      style={{
        position: "fixed",
        bottom: "20px",
        right: "20px",
        width: "350px",
        height: "450px",
        background: "#fff",
        borderRadius: "15px",
        boxShadow: "0 8px 25px rgba(0,0,0,0.3)",
        display: "flex",
        flexDirection: "column",
        zIndex: 2000,
      }}
    >
      {/* Header */}
      <div
        style={{
          background: "#A0522D",
          color: "#fff",
          padding: "10px",
          borderTopLeftRadius: "15px",
          borderTopRightRadius: "15px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontWeight: "bold",
        }}
      >
        Recipe Assistant 
        <button
          style={{
            background: "transparent",
            border: "none",
            color: "#fff",
            fontSize: "1.2rem",
            cursor: "pointer",
          }}
          onClick={onClose}
        >
          ✖
        </button>
      </div>

      {/* Messages */}
      <div
        style={{
          flex: 1,
          padding: "10px",
          overflowY: "auto",
          fontSize: "0.9rem",
        }}
      >
        {messages.map((msg, i) => (
          <div
            key={i}
            style={{
              textAlign: msg.sender === "user" ? "right" : "left",
              margin: "8px 0",
            }}
          >
            <span
              style={{
                display: "inline-block",
                padding: "8px 12px",
                borderRadius: "12px",
                background:
                  msg.sender === "user" ? "#D2691E" : "rgba(0,0,0,0.1)",
                color: msg.sender === "user" ? "#fff" : "#000",
                maxWidth: "75%",
                wordWrap: "break-word",
              }}
            >
              {msg.text}
            </span>
          </div>
        ))}
      </div>

      {/* Input */}
      <div
        style={{
          display: "flex",
          padding: "10px",
          borderTop: "1px solid #eee",
        }}
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your question..."
          style={{
            flex: 1,
            border: "1px solid #ccc",
            borderRadius: "8px",
            padding: "8px",
            marginRight: "8px",
          }}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button
          onClick={sendMessage}
          style={{
            background: "#A0522D",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            padding: "8px 15px",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Send
        </button>
      </div>
    </div>
  );
}

export default ChatBox;
