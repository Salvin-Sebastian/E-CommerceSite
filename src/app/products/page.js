import React from "react";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";
import "../Home.css"; // Reuse grid styles

export const metadata = {
  title: "Shop - ShopCart",
  description: "Browse our premium collection",
};

export default function ProductsPage() {
  return (
    <div className="home-container" style={{ paddingTop: '2rem' }}>
      <div className="section-header">
        <h1 className="section-title">All Products</h1>
      </div>
      <div className="products-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
