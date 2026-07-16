import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../styles/product.css";

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("/api/products");
        const data = await res.json();
        setProducts(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()),
  );

  useEffect(() => {
    setActiveIndex(0);
  }, [search]);

  useEffect(() => {
    if (filteredProducts.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % filteredProducts.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [filteredProducts.length]);

  const visibleProducts = Array.from(
    { length: Math.min(3, filteredProducts.length) },
    (_, index) =>
      filteredProducts[(activeIndex + index) % filteredProducts.length],
  );

  return (
    <div className="shop-container">
      <div className="shop-header">
        <span className="section-label">Collection</span>
        <h2>All Products</h2>
        <p>Discover our curated selection of premium products.</p>
      </div>
      <input
        type="text"
        placeholder="Search products"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-bar"
      />
      {loading ? (
        <p className="loading-text">Loading products…</p>
      ) : filteredProducts.length === 0 ? (
        <p className="loading-text">No products found.</p>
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
            {filteredProducts.map((product, index) => (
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
    </div>
  );
};

export default Shop;
