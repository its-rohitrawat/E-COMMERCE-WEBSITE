import React from "react";
import { Link } from "react-router-dom";
import "../styles/footer.css";

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <h3>SoiShop</h3>
          <p>Premium E-Commerce Platform</p>
        </div>
        <div className="footer-links">
          <Link to="/about">About</Link>
          <Link to="/return">Return Policy</Link>
          <Link to="/disclaimer">Disclaimer</Link>
        </div>
        <p className="footer-copy">
          &copy; {new Date().getFullYear()} SoiShop. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
