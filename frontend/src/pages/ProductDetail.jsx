import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/cartSlice';
import '../styles/product.css';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`/api/products/${id}`);
        const data = await res.json();
        setProduct(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    if (product) {
      dispatch(addToCart({
        productId: product._id,
        name: product.name,
        price: product.price,
        imageUrl: product.imageUrl,
        qty: 1
      }));
      alert('Successfully added to your cart!');
    }
  };

  if (loading) return <p className="loading-text" style={{ padding: '80px 40px' }}>Loading product…</p>;
  if (!product) return <p className="loading-text" style={{ padding: '80px 40px', color: '#dc2626' }}>Product not found</p>;

  return (
    <div className="product-detail-wrapper">
      <div className="breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <Link to="/shop">Shop</Link>
        <span>/</span>
        <span>{product.name}</span>
      </div>

      <div className="product-detail">
        <div className="detail-image-container">
          <img src={product.imageUrl} alt={product.name} className="detail-image" />
          <span className="product-badge">20% OFF</span>
        </div>

        <div className="detail-info">
          <span className="section-label">{product.category}</span>
          <h2>{product.name}</h2>
          <p className="detail-price">₹{product.price.toFixed(2)}</p>
          <p>{product.description}</p>
          <button onClick={handleAddToCart} className="btn">Add to Cart</button>
          <p className={`stock-status ${product.stock > 0 ? 'in-stock' : 'out-of-stock'}`}>
            {product.stock > 0 ? `In Stock — ${product.stock} available` : 'Out of Stock'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
