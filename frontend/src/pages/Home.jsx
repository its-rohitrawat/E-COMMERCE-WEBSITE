import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import "../styles/home.css";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("/api/products");
        const data = await res.json();
        setProducts(data.slice(0, 4));
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div className="home-page">
      <section className="hero">
        <h1 className="hero-title">SoiShop</h1>
        <p className="hero-subtitle">E-COMMERCE &amp; PREMIUM PRODUCTS</p>
        <p className="hero-description">
          Hello, welcome to SoiShop — a thoughtfully designed e-commerce
          platform. We focus on quality products, clean design, and a seamless
          shopping experience with attention to detail in every interaction.
        </p>
        <Link to="/shop" className="hero-cta">
          Explore Shop →
        </Link>
      </section>

      <section className="featured-section">
        <div className="featured-header">
          <span className="section-label">Curated Selection</span>
          <h2>Featured Products</h2>
        </div>
        {loading ? (
          <p className="loading-text">Loading products…</p>
        ) : (
          <div className="product-grid">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
        <div className="featured-footer">
          <Link to="/shop" className="btn btn-outline">
            View All Products
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
