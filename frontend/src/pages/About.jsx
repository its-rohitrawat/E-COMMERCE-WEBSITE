import React from 'react';
import '../styles/about.css';

const About = () => {
  return (
    <div className="about-page">
      <div className="about-content">
        <img src="/cat.jpg" alt="its-rohitrawat" className="about-avatar" />
        <span className="section-label">About</span>
        <h2>Rohit Singh Rawat</h2>
        <p className="about-handle">@its-rohitrawat</p>
        <p className="about-bio">
          Join the community and grow together! Welcome to my platform where we build,
          deploy, and scale highly engineered systems.
        </p>
        <div className="about-links">
          <a href="https://github.com/its-rohitrawat" target="_blank" rel="noreferrer">Github</a>
          <a href="https://youtube.com/@soiboi" target="_blank" rel="noreferrer">YouTube</a>
          <a href="https://instagram.com/_rohitrawatt" target="_blank" rel="noreferrer">Instagram</a>
          <a href="https://www.linkedin.com/in/rohit-singh-rawat-aa5444234/" target="_blank" rel="noreferrer">LinkedIn</a>
          
        </div>
      </div>
    </div>
  );
};

export default About;
