"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { Trash2, Plus, Minus, ArrowRight, CheckCircle } from "lucide-react";
import "./Cart.css";

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, cartTotal, clearCart, isLoaded } = useCart();
  const { user } = useAuth();
  const router = useRouter();
  
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);
  const [address, setAddress] = useState({
    fullName: "",
    street: "",
    city: "",
    zip: "",
    country: ""
  });

  if (!isLoaded) return null;

  const handleCheckoutClick = () => {
    if (!user) {
      router.push("/login");
    } else {
      setShowAddressForm(true);
    }
  };

  const handleAddressSubmit = (e) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Mock processing delay
    setTimeout(() => {
      setIsProcessing(false);
      setCheckoutSuccess(true);
      clearCart();
    }, 1500);
  };

  if (checkoutSuccess) {
    return (
      <div className="cart-empty-container text-center">
        <CheckCircle size={64} style={{ color: 'var(--accent-primary)', marginBottom: '1rem' }} />
        <h2>Order Confirmed!</h2>
        <p>Thank you for your purchase. Your order is being processed.</p>
        <p className="mt-4" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
          Shipping to: {address.fullName}, {address.street}, {address.city} {address.zip}
        </p>
        <Link href="/products" className="btn btn-primary mt-6">
          Continue Shopping
        </Link>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="cart-empty-container">
        <h2>Your cart is empty</h2>
        <p>Looks like you haven't added anything to your cart yet.</p>
        <Link href="/products" className="btn btn-primary mt-4">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <h1 className="cart-title">Your Cart</h1>
      
      <div className="cart-grid">
        <div className="cart-items">
          {cart.map((item) => (
            <div key={item.id} className="cart-item glass-panel">
              <div className="cart-item-image-container">
                <img src={item.image} alt={item.name} className="cart-item-image" />
              </div>
              
              <div className="cart-item-details">
                <h3>{item.name}</h3>
                <p className="cart-item-price">${item.price.toFixed(2)}</p>
                
                <div className="cart-item-actions">
                  <div className="quantity-controls">
                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                      <Minus size={16} />
                    </button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                      <Plus size={16} />
                    </button>
                  </div>
                  <button 
                    className="remove-btn"
                    onClick={() => removeFromCart(item.id)}
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="cart-summary glass-panel">
          <h3>Order Summary</h3>
          <div className="summary-row">
            <span>Subtotal</span>
            <span>${cartTotal.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span>Free</span>
          </div>
          <div className="summary-divider"></div>
          <div className="summary-row total">
            <span>Total</span>
            <span className="text-gradient">${cartTotal.toFixed(2)}</span>
          </div>
          
          {!showAddressForm ? (
            <button 
              className="btn btn-primary checkout-btn"
              onClick={handleCheckoutClick}
            >
              {!user ? "Sign in to Checkout" : "Proceed to Checkout"}
              <ArrowRight size={18} style={{ marginLeft: '0.5rem' }} />
            </button>
          ) : (
            <div className="address-form-container mt-6 pt-4 border-t" style={{ borderColor: 'var(--border-color)' }}>
              <h4 className="mb-4 text-lg font-semibold">Shipping Address</h4>
              <form onSubmit={handleAddressSubmit} className="flex-col gap-3">
                <input 
                  type="text" 
                  placeholder="Full Name" 
                  className="form-input text-sm" 
                  required 
                  value={address.fullName}
                  onChange={(e) => setAddress({...address, fullName: e.target.value})}
                />
                <input 
                  type="text" 
                  placeholder="Street Address" 
                  className="form-input text-sm" 
                  required 
                  value={address.street}
                  onChange={(e) => setAddress({...address, street: e.target.value})}
                />
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    placeholder="City" 
                    className="form-input text-sm flex-1" 
                    required 
                    value={address.city}
                    onChange={(e) => setAddress({...address, city: e.target.value})}
                  />
                  <input 
                    type="text" 
                    placeholder="ZIP Code" 
                    className="form-input text-sm w-24" 
                    required 
                    value={address.zip}
                    onChange={(e) => setAddress({...address, zip: e.target.value})}
                  />
                </div>
                <input 
                  type="text" 
                  placeholder="Country" 
                  className="form-input text-sm" 
                  required 
                  value={address.country}
                  onChange={(e) => setAddress({...address, country: e.target.value})}
                />
                <button 
                  type="submit" 
                  className="btn btn-primary w-full mt-2"
                  disabled={isProcessing}
                >
                  {isProcessing ? "Processing Order..." : "Place Order"}
                </button>
                <button 
                  type="button" 
                  className="btn btn-secondary w-full mt-2"
                  onClick={() => setShowAddressForm(false)}
                  disabled={isProcessing}
                >
                  Cancel
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
