import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";
import "./Home.css";

export default function Home() {
  const featuredProducts = products.slice(0, 3);

  return (
    <div className="home-container">
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            Discover the <span className="text-gradient">Future</span> of Tech
          </h1>
          <p className="hero-subtitle">
            Premium gear for the modern visionary. Experience unmatched quality and design.
          </p>
          <div className="hero-actions">
            <Link href="/products" className="btn btn-primary">
              Shop Now
            </Link>
            <Link href="/login" className="btn btn-secondary">
              Sign In
            </Link>
            <Link href="/login?mode=signup" className="btn btn-secondary">
              Sign Up
            </Link>
          </div>
        </div>
      </section>

      <section className="featured-section">
        <div className="section-header">
          <h2 className="section-title">Featured Drops</h2>
          <Link href="/products" className="view-all-link text-gradient">
            View All &rarr;
          </Link>
        </div>
        <div className="products-grid">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
