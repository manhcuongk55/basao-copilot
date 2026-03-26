"use client";

import { useState, useEffect, useRef } from "react";

type Agent = "lead" | "crm" | "valuation";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  agent?: Agent;
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: "Welcome to Basao Copilot. I am your AI Operating System. How can I assist you today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [selectedAgent, setSelectedAgent] = useState<Agent>("lead");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input, agent: selectedAgent, userId: "basao-user-1" }),
      });

      const data = await response.json();

      const assistantMessage: Message = {
        id: Date.now().toString(),
        role: "assistant",
        content: data.content,
        agent: data.agent,
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error("Chat error:", error);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <>
      {/* Sidebar */}
      <aside className="sidebar">
        <div style={{ marginBottom: "20px" }}>
          <h2 style={{ fontSize: "1.2rem", fontWeight: "700", color: "var(--accent)" }}>BASAO</h2>
          <p style={{ fontSize: "0.75rem", color: "var(--muted)" }}>AI Operating System</p>
        </div>

        <button className="glass" style={{ width: "100%", padding: "10px", textAlign: "left", marginBottom: "20px", cursor: "pointer", color: "white" }}>
          + New Chat
        </button>

        <div style={{ flex: 1 }}>
          <p style={{ fontSize: "0.75rem", color: "var(--muted)", marginBottom: "10px", textTransform: "uppercase" }}>Select Agent</p>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {(["lead", "crm", "valuation"] as Agent[]).map((agent) => (
              <button
                key={agent}
                onClick={() => setSelectedAgent(agent)}
                className="glass"
                style={{
                  padding: "10px",
                  textAlign: "left",
                  cursor: "pointer",
                  color: selectedAgent === agent ? "var(--accent)" : "white",
                  border: selectedAgent === agent ? "1px solid var(--accent)" : "1px solid var(--border)",
                  background: selectedAgent === agent ? "rgba(167, 139, 250, 0.1)" : "var(--card-bg)",
                }}
              >
                {agent.toUpperCase()} Agent
              </button>
            ))}
          </div>
        </div>

        <div style={{ paddingTop: "20px", borderTop: "1px solid var(--border)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div style={{ width: "32px", height: "32px", borderRadius: "50%", background: "var(--accent)", display: "flex", alignItems: "center", justifyItems: "center", justifyContent: "center" }}>B</div>
            <div>
              <p style={{ fontSize: "0.85rem" }}>Basao Identity</p>
              <p style={{ fontSize: "0.7rem", color: "var(--muted)" }}>Verified Account</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Chat Area */}
      <main className="main-content">
        <header className="glass" style={{ padding: "15px 30px", borderBottom: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center", margin: "10px" }}>
          <div>
            <span style={{ fontSize: "0.85rem", color: "var(--muted)" }}>Agent Context: </span>
            <span style={{ fontSize: "0.85rem", color: "var(--accent)", fontWeight: "600" }}>{selectedAgent.toUpperCase()}</span>
          </div>
          <div style={{ fontSize: "0.7rem", color: "var(--accent-cyan)" }}>
            ● System Active
          </div>
        </header>

        <div style={{ flex: 1, overflowY: "auto", padding: "20px" }}>
          <div style={{ maxWidth: "800px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "25px" }}>
            {messages.map((msg) => (
              <div key={msg.id} className="fade-in" style={{ display: "flex", gap: "15px", flexDirection: msg.role === "user" ? "row-reverse" : "row" }}>
                <div style={{ 
                  width: "36px", 
                  height: "36px", 
                  borderRadius: "8px", 
                  background: msg.role === "user" ? "var(--secondary-bg)" : "var(--accent)", 
                  flexShrink: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "0.9rem"
                }}>
                  {msg.role === "user" ? "U" : "B"}
                </div>
                <div className="glass" style={{ 
                  padding: "15px 20px", 
                  maxWidth: "80%", 
                  lineHeight: "1.6",
                  background: msg.role === "user" ? "rgba(255, 255, 255, 0.05)" : "var(--card-bg)"
                }}>
                  {msg.content}
                </div>
              </div>
            ))}
            {isTyping && (
              <div style={{ display: "flex", gap: "15px" }}>
                <div style={{ width: "36px", height: "36px", borderRadius: "8px", background: "var(--accent)", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>B</div>
                <div className="glass" style={{ padding: "15px 20px", display: "flex", gap: "4px" }}>
                  <span className="typing-dot" style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--accent)", animation: "bounce 1s infinite 0.1s" }}></span>
                  <span className="typing-dot" style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--accent)", animation: "bounce 1s infinite 0.2s" }}></span>
                  <span className="typing-dot" style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--accent)", animation: "bounce 1s infinite 0.3s" }}></span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>

        <div style={{ padding: "20px 40px", borderTop: "1px solid var(--border)" }}>
          <div style={{ maxWidth: "800px", margin: "0 auto", position: "relative" }}>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && (e.preventDefault(), handleSend())}
              placeholder={`Message ${selectedAgent.toUpperCase()} Agent...`}
              className="glass"
              style={{
                width: "100%",
                padding: "15px 60px 15px 20px",
                height: "60px",
                resize: "none",
                color: "white",
                outline: "none",
                fontSize: "1rem",
              }}
            />
            <button
              onClick={handleSend}
              style={{
                position: "absolute",
                right: "15px",
                top: "15px",
                background: "var(--accent)",
                border: "none",
                color: "white",
                width: "30px",
                height: "30px",
                borderRadius: "6px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              ↑
            </button>
          </div>
          <p style={{ textAlign: "center", fontSize: "0.7rem", color: "var(--muted)", marginTop: "10px" }}>
            Basao Copilot can make mistakes. Check important info.
          </p>
        </div>
      </main>

      <style jsx global>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
      `}</style>
    </>
  );
}
