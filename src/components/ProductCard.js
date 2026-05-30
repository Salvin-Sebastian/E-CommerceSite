"use client";

import React from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import "./ProductCard.css";

export default function ProductCard({ product }) {
  const { cart, addToCart, updateQuantity } = useCart();
  
  const cartItem = cart?.find(item => item.id === product.id);
  const quantity = cartItem ? cartItem.quantity : 0;

  return (
    <div className="product-card glass-panel animate-fade-in">
      <Link href={`/products/${product.id}`} className="product-image-container">
        {/* Placeholder for real image, using a gradient for MVP */}
        <div className="product-image-placeholder" style={{ background: product.color || 'var(--bg-secondary)' }}>
          <img src={product.image} alt={product.name} className="product-image" />
        </div>
      </Link>
      
      <div className="product-info">
        <div className="product-header">
          <Link href={`/products/${product.id}`}>
            <h3 className="product-title">{product.name}</h3>
          </Link>
          <span className="product-price">${product.price.toFixed(2)}</span>
        </div>
        
        <p className="product-category">{product.category}</p>
        
        {quantity > 0 ? (
          <div className="quantity-controls">
            <button 
              className="quantity-btn"
              onClick={() => updateQuantity(product.id, quantity - 1)}
            >
              -
            </button>
            <span className="quantity-display">{quantity}</span>
            <button 
              className="quantity-btn"
              onClick={() => updateQuantity(product.id, quantity + 1)}
            >
              +
            </button>
          </div>
        ) : (
          <button 
            className="add-to-cart-btn"
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>
        )}
      </div>
    </div>
  );
}
