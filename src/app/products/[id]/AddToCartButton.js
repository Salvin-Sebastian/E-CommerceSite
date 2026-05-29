"use client";

import React, { useState } from "react";
import { useCart } from "@/context/CartContext";
import { ShoppingCart } from "lucide-react";

export default function AddToCartButton({ product }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <button 
      className={`btn ${added ? 'btn-success' : 'btn-primary'} add-to-cart-large`}
      onClick={handleAdd}
    >
      <ShoppingCart size={20} style={{ marginRight: '0.5rem' }} />
      {added ? "Added to Cart!" : "Add to Cart"}
    </button>
  );
}
