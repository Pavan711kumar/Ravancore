import React from 'react';
import './Footer.css';

export function Footer() {
  return (
    <footer className="footer section-overlay">
      <div className="container footer-container">
        <div className="footer-brand">
          <h2 className="footer-logo">RavanCore</h2>
          <p className="footer-tagline">Building the digital kingdom.</p>
        </div>
        
        <div className="footer-nav">
          <a href="#home">Home</a>
          <a href="#products">Products</a>
          <a href="#about">About</a>
          <a href="#team">Team</a>
          <a href="#contact">Contact</a>
        </div>
        
        <div className="footer-socials">
          <a href="#">Twitter/X</a>
          <a href="#">LinkedIn</a>
          <a href="#">GitHub</a>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} RavanCore. All rights reserved.</p>
      </div>
    </footer>
  );
}
