import React from 'react';
import { motion } from 'framer-motion';
import './Sections.css'; // Common css for sections

export function HeroSection() {
  return (
    <section id="home" className="section-overlay hero-section">
      <div className="container hero-container">
        <motion.div 
          className="hero-content"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <p className="brand-statement text-gold">RAVANCORE — SOFTWARE PRODUCTS & SAAS</p>
          <h1 className="hero-title">BUILDING THE<br/>DIGITAL KINGDOM.</h1>
          <p className="hero-subtitle">
            RavanCore builds SaaS products and software solutions that turn ambitious ideas into powerful digital products.
          </p>
          
          <div className="hero-ctas">
            <button className="btn btn-primary">Explore Our Products</button>
            <button className="btn btn-secondary">Meet RavanCore</button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
