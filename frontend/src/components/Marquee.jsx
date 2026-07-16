import React from 'react';
import '../styles/marquee.css';

const Marquee = ({ text = 'Free shipping on orders over ₹500 · New arrivals every week · Premium quality guaranteed' }) => {
  const items = Array(6).fill(text);

  return (
    <div className="marquee-wrapper">
      <div className="marquee-track">
        {items.map((item, i) => (
          <span key={i} className="marquee-item">
            {item}
            <span className="marquee-dot">·</span>
          </span>
        ))}
      </div>
      <div className="marquee-track" aria-hidden="true">
        {items.map((item, i) => (
          <span key={i} className="marquee-item">
            {item}
            <span className="marquee-dot">·</span>
          </span>
        ))}
      </div>
    </div>
  );
};

export default Marquee;
