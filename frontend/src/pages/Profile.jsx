import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { apiFetch } from '../config/api';
import '../styles/page.css';

const Profile = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    const fetchMyOrders = async () => {
      try {
        const res = await apiFetch('/api/orders/myorders', {
          headers: { Authorization: `Bearer ${user.token}` }
        });
        const data = await res.json();
        if (res.ok) {
          setOrders(Array.isArray(data) ? data : []);
        } else {
          if (res.status === 401) {
            logout();
            navigate('/login');
          }
          setOrders([]);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchMyOrders();
  }, [user, navigate, logout]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getStatusClass = (status) => {
    if (status === 'Delivered') return 'delivered';
    if (status === 'Shipped') return 'shipped';
    return 'pending';
  };

  if (!user) return null;

  return (
    <div className="profile-page">
      <div className="profile-header">
        <div className="profile-info">
          <span className="section-label">Account</span>
          <h2>My Profile</h2>
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <span className="profile-badge">{user.role}</span>
        </div>
        <button onClick={handleLogout} className="btn btn-outline">Logout</button>
      </div>

      <div className="profile-orders">
        <h3>Order History</h3>
        {loading ? (
          <p className="loading-text">Fetching your orders…</p>
        ) : orders.length === 0 ? (
          <div className="profile-empty">
            <p>You haven't placed any orders yet.</p>
            <Link to="/shop" className="btn">Start Shopping</Link>
          </div>
        ) : (
          orders.map(order => (
            <div key={order._id} className="order-card">
              <div>
                <p>Order ID: {order._id}</p>
                <p>Placed: {new Date(order.createdAt).toLocaleDateString()}</p>
                <p>Total: ₹{order.totalAmount.toFixed(2)}</p>
              </div>
              <span className={`order-status ${getStatusClass(order.status)}`}>
                {order.status}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Profile;
