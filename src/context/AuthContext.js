"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Simulated auth check
    const savedUser = localStorage.getItem("auth_user");
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        console.error("Failed to parse user", e);
      }
    }
    setIsLoaded(true);
  }, []);

  const login = async (email, password) => {
    // Simulated API call
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email && password.length >= 6) {
          const newUser = { id: 'usr_' + Date.now(), email, name: email.split('@')[0] };
          setUser(newUser);
          localStorage.setItem("auth_user", JSON.stringify(newUser));
          resolve(newUser);
        } else {
          reject(new Error("Invalid credentials. Password must be at least 6 characters."));
        }
      }, 800);
    });
  };

  const signup = async (name, email, password) => {
    // Simulated API call for sign up
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (name && email && password.length >= 6) {
          const newUser = { id: 'usr_' + Date.now(), email, name };
          setUser(newUser);
          localStorage.setItem("auth_user", JSON.stringify(newUser));
          resolve(newUser);
        } else {
          reject(new Error("Invalid inputs. Please provide a valid name, email, and password (min 6 characters)."));
        }
      }, 800);
    });
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("auth_user");
  };

  return (
    <AuthContext.Provider value={{ user, isLoaded, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
