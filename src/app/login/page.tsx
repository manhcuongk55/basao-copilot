"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate login
    router.push("/");
  };

  return (
    <div style={{ 
      display: "flex", 
      height: "100vh", 
      width: "100vw", 
      alignItems: "center", 
      justifyContent: "center",
      background: "radial-gradient(circle at center, #111827 0%, #0a0e1a 100%)"
    }}>
      <div className="glass fade-in" style={{ 
        width: "100%", 
        maxWidth: "400px", 
        padding: "40px", 
        textAlign: "center" 
      }}>
        <div style={{ marginBottom: "30px" }}>
          <h1 style={{ fontSize: "2rem", fontWeight: "800", color: "var(--accent)", letterSpacing: "2px" }}>BASAO</h1>
          <p style={{ color: "var(--muted)", fontSize: "0.9rem" }}>Awakening the Truth</p>
        </div>

        <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div style={{ textAlign: "left" }}>
            <label style={{ fontSize: "0.8rem", color: "var(--muted)", marginBottom: "5px", display: "block" }}>Basao ID (Email)</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="glass" 
              style={{ width: "100%", padding: "12px", background: "rgba(255,255,255,0.05)", border: "1px solid var(--border)", color: "white" }}
              placeholder="name@basao.id"
            />
          </div>
          <div style={{ textAlign: "left" }}>
            <label style={{ fontSize: "0.8rem", color: "var(--muted)", marginBottom: "5px", display: "block" }}>Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="glass" 
              style={{ width: "100%", padding: "12px", background: "rgba(255,255,255,0.05)", border: "1px solid var(--border)", color: "white" }}
              placeholder="••••••••"
            />
          </div>
          <button 
            type="submit" 
            style={{ 
              background: "var(--accent)", 
              color: "white", 
              padding: "12px", 
              border: "none", 
              borderRadius: "8px", 
              fontWeight: "600", 
              cursor: "pointer",
              marginTop: "10px"
            }}
          >
            Sign In with Basao Identity
          </button>
        </form>

        <div style={{ marginTop: "30px", fontSize: "0.8rem", color: "var(--muted)" }}>
          Don&apos;t have a Basao ID? <a href="#" style={{ color: "var(--accent)" }}>Request access</a>
        </div>
      </div>
    </div>
  );
}
