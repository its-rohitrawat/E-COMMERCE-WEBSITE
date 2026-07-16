import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../styles/home.css";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("/api/products");
        const data = await res.json();
        setProducts(data.slice(0, 6));
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    if (products.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % products.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [products.length]);

  const visibleProducts =
    products.length > 0
      ? [
          products[activeIndex],
          products[(activeIndex + 1) % products.length],
          products[(activeIndex + 2) % products.length],
        ]
      : [];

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
          <div className="product-carousel-wrapper">
            <div className="product-carousel-track">
              {visibleProducts.map((product) => (
                <div key={product._id} className="product-carousel-card">
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="product-carousel-image"
                  />
                  <div className="product-carousel-info">
                    <h3>{product.name}</h3>
                    <p className="product-carousel-price">₹{product.price}</p>
                    <Link to={`/product/${product._id}`} className="btn">
                      View Details
                    </Link>
                  </div>
                </div>
              ))}
            </div>
            <div className="carousel-dots">
              {products.map((product, index) => (
                <button
                  key={product._id}
                  className={`carousel-dot ${activeIndex === index ? "active" : ""}`}
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Show product ${index + 1}`}
                />
              ))}
            </div>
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
