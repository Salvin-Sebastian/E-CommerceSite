"use client";

import React, { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import "./Login.css";

export default function LoginPage() {
  const { login, user, logout } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  if (user) {
    return (
      <div className="login-container">
        <div className="login-box glass-panel text-center">
          <h2>Welcome, {user.name}!</h2>
          <p className="mb-4">You are currently logged in.</p>
          <div className="flex-col gap-4">
            <button className="btn btn-secondary w-full" onClick={() => router.push("/products")}>
              Continue Shopping
            </button>
            <button className="btn btn-secondary w-full" style={{ borderColor: 'var(--error)' }} onClick={logout}>
              Log out
            </button>
          </div>
        </div>
      </div>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await login(email, password);
      router.push("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-box glass-panel">
        <div className="login-header">
          <h2>Welcome Back</h2>
          <p>Log in to access your premium account</p>
        </div>
        
        {error && <div className="error-message">{error}</div>}
        
        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input 
              type="email" 
              id="email" 
              className="form-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required 
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input 
              type="password" 
              id="password" 
              className="form-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Min. 6 characters"
              required 
            />
          </div>
          
          <button type="submit" className="btn btn-primary w-full" disabled={loading}>
            {loading ? "Authenticating..." : "Log In"}
          </button>
        </form>
        
        <div className="login-footer">
          <p>Don't have an account? <a href="#" className="text-gradient">Sign up</a></p>
        </div>
      </div>
    </div>
  );
}
