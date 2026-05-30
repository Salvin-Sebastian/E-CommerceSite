import React from "react";
import { notFound } from "next/navigation";
import { products } from "@/data/products";
import AddToCartButton from "./AddToCartButton";
import "./ProductDetail.css";

export function generateMetadata({ params }) {
  const product = products.find((p) => p.id === params.id);
  if (!product) return { title: "Product Not Found" };
  return { title: `${product.name} - ShopCart` };
}

export default function ProductDetailPage({ params }) {
  const product = products.find((p) => p.id === params.id);

  if (!product) {
    notFound();
  }

  return (
    <div className="product-detail-container">
      <div className="product-detail-grid">
        <div className="detail-image-wrapper glass-panel">
          <div className="detail-image-placeholder" style={{ background: product.color || 'var(--bg-secondary)' }}>
            <img src={product.image} alt={product.name} className="detail-image" />
          </div>
        </div>
        <div className="detail-info">
          <p className="detail-category text-gradient">{product.category}</p>
          <h1 className="detail-title">{product.name}</h1>
          <p className="detail-price">${product.price.toFixed(2)}</p>
          
          <div className="detail-divider"></div>
          
          <div className="detail-description">
            <h3>About this item</h3>
            <p>{product.description}</p>
          </div>
          
          <div className="detail-actions">
            <AddToCartButton product={product} />
          </div>
        </div>
      </div>
    </div>
  );
}
