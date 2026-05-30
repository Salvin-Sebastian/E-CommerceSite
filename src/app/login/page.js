"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import "./Login.css";

export default function LoginPage() {
  const { login, signup, user, logout } = useAuth();
  const [mode, setMode] = useState("login"); // 'login' or 'signup'
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  useEffect(() => {
    // Client-side check for mode
    const searchParams = new URLSearchParams(window.location.search);
    if (searchParams.get("mode") === "signup") {
      setMode("signup");
    }
  }, []);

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
      if (mode === "login") {
        await login(email, password);
      } else {
        if (password !== confirmPassword) {
          throw new Error("Passwords do not match.");
        }
        await signup(name, email, password);
      }
      router.push("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const toggleMode = (e) => {
    e.preventDefault();
    setMode(mode === "login" ? "signup" : "login");
    setError("");
  };

  return (
    <div className="login-container">
      <div className="login-box glass-panel">
        <div className="login-header">
          <h2>{mode === "login" ? "Welcome Back" : "Create Account"}</h2>
          <p>{mode === "login" ? "Log in to access your premium account" : "Join the club for exclusive gear"}</p>
        </div>
        
        {error && <div className="error-message">{error}</div>}
        
        <form onSubmit={handleSubmit} className="login-form">
          {mode === "signup" && (
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input 
                type="text" 
                id="name" 
                className="form-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
                required={mode === "signup"}
              />
            </div>
          )}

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

          {mode === "signup" && (
            <div className="form-group">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <input 
                type="password" 
                id="confirmPassword" 
                className="form-input"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter your password"
                required={mode === "signup"}
              />
            </div>
          )}
          
          <button type="submit" className="btn btn-primary w-full" disabled={loading}>
            {loading ? "Processing..." : (mode === "login" ? "Log In" : "Sign Up")}
          </button>
        </form>
        
        <div className="login-footer">
          <p>
            {mode === "login" ? "Don't have an account? " : "Already have an account? "}
            <a href="#" onClick={toggleMode} className="text-gradient">
              {mode === "login" ? "Sign up" : "Log in"}
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
