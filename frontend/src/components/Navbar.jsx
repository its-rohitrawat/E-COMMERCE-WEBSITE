import React, { useContext, useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { useSelector } from "react-redux";
import "../styles/navbar.css";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const cartItems = useSelector((state) => state.cart.cartItems);
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-IN", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }),
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate("/login");
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="site-header">
        <div className="header-meta">
          <span className="version-badge">Version SoiShop-V1</span>
          <span className="local-time">Local Time India : {time}</span>
          <button
            className="menu-btn"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            [Menu]
          </button>
        </div>
      </header>

      <div className={`menu-overlay ${menuOpen ? "open" : ""}`}>
        <div className="menu-overlay-header">
          <span className="menu-brand">SoiShop</span>
          <button
            className="menu-close"
            onClick={closeMenu}
            aria-label="Close menu"
          >
            [Close]
          </button>
        </div>
        <nav className="menu-nav">
          <Link to="/" onClick={closeMenu}>
            Home
          </Link>
          <Link to="/shop" onClick={closeMenu}>
            Shop
          </Link>
          <Link to="/cart" onClick={closeMenu}>
            Cart ({cartItems.length})
          </Link>
          <Link to="/about" onClick={closeMenu}>
            About
          </Link>
          {user ? (
            <>
              <Link to="/profile" onClick={closeMenu}>
                Profile — {user.name}
              </Link>
              {user.role === "admin" && (
                <Link to="/admin" onClick={closeMenu}>
                  Admin
                </Link>
              )}
              <button onClick={handleLogout} className="menu-logout">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={closeMenu}>
                Login
              </Link>
              <Link to="/register" onClick={closeMenu}>
                Register
              </Link>
            </>
          )}
        </nav>
        <div className="menu-footer">
          <Link to="/return" onClick={closeMenu}>
            Return Policy
          </Link>
          <Link to="/disclaimer" onClick={closeMenu}>
            Disclaimer
          </Link>
        </div>
      </div>
    </>
  );
};

export default Navbar;
