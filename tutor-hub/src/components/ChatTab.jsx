import React, { useState, useEffect, useRef } from "react";

export default function ChatTab() {
  const [messages, setMessages] = useState([
    { id: 1, sender: "bot", name: "Tutor Bot", text: "Hello! How can I help you today?" },
  ]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef(null);

  const handleSend = () => {
    if (!input.trim()) return;

    // Add user message
    setMessages((prev) => [
      ...prev,
      { id: prev.length + 1, sender: "user", name: "You", text: input },
    ]);
    setInput("");

    // Simulate bot reply
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { id: prev.length + 1, sender: "bot", name: "Tutor Bot", text: "This is a bot reply." },
      ]);
    }, 1000);
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="chat-tab-full">
      <div className="messages-full">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`message-full ${msg.sender === "bot" ? "bot" : "user"}`}
          >
            <div className="message-name">{msg.name}</div>
            <div className="message-bubble">{msg.text}</div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div className="chat-input-full">
        <input
          type="text"
          placeholder="Type your message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />
        <button onClick={handleSend}>Send</button>
      </div>
    </div>
  );
}
