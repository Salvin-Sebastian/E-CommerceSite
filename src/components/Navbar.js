"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingCart, User, LogOut, Sun, Moon } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { useTheme } from "@/context/ThemeContext";
import "./Navbar.css";

export default function Navbar() {
  const { cartCount, isLoaded: cartLoaded } = useCart();
  const { user, logout, isLoaded: authLoaded } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();

  if (!cartLoaded || !authLoaded) return null; // Avoid hydration mismatch

  return (
    <nav className="navbar glass-panel">
      <div className="container nav-content">
        <Link href="/" className="nav-logo text-gradient">
          ShopCart
        </Link>
        <div className="nav-links">
          <Link href="/products" className={`nav-link ${pathname.startsWith("/products") ? "active" : ""}`}>
            Shop
          </Link>
          <div className="nav-actions">
            <button onClick={toggleTheme} className="nav-icon-link theme-toggle" title="Toggle Theme" style={{ background: 'transparent', border: 'none', color: 'inherit', cursor: 'pointer', padding: 0 }}>
              {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <Link href="/cart" className="nav-icon-link">
              <ShoppingCart size={20} />
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </Link>
            {user ? (
              <div className="user-menu">
                <span className="user-name">Hi, {user.name}</span>
                <button onClick={logout} className="logout-btn" title="Logout">
                  <LogOut size={18} />
                </button>
              </div>
            ) : (
              <Link href="/login" className="nav-icon-link login-link">
                <User size={20} />
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
