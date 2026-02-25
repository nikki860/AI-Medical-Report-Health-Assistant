import React, { useState } from "react";
import { askQuestion } from "../services/api";
import Message from "./Message";
import Disclaimer from "./Disclaimer";

function ChatBot() {
  const [messages, setMessages] = useState([]);
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);

  const sendQuestion = async () => {
    if (!question) return;

    setMessages([...messages, { sender: "You", text: question }]);
    setQuestion("");
    setLoading(true);

    try {
      const res = await askQuestion(question);
      setMessages((prev) => [
        ...prev,
        { sender: "AI", text: res.data.answer }
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { sender: "AI", text: "Error getting response" }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h3>Ask About Your Report</h3>

      <div style={{ minHeight: "200px", border: "1px solid #ccc", padding: "10px" }}>
        {messages.map((msg, i) => (
          <Message key={i} sender={msg.sender} text={msg.text} />
        ))}
        {loading && <p>Thinking...</p>}
      </div>

      <input
        type="text"
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        placeholder="Ask a question..."
      />
      <button onClick={sendQuestion}>Send</button>

      <Disclaimer />
    </div>
  );
}

export default ChatBot;
