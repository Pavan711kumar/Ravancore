import React from 'react';
import { motion } from 'framer-motion';
import './Sections.css';

export function ProductsSection() {
  const products = [
    { id: 1, title: 'PRODUCT 01', type: 'SaaS Product', status: 'Coming Soon' },
    { id: 2, title: 'PRODUCT 02', type: 'SaaS Product', status: 'Coming Soon' },
    { id: 3, title: 'PRODUCT 03', type: 'Software Platform', status: 'Coming Soon' },
  ];

  return (
    <section id="products" className="section-overlay dark-section" style={{ minHeight: '120vh' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 className="section-title">PRODUCTS BUILT FOR THE REAL WORLD.</h2>
          <p className="section-subtitle center">
            We turn ideas into scalable SaaS products designed to solve meaningful problems.
          </p>
        </div>

        <div className="products-grid">
          {products.map((product, index) => (
            <motion.div 
              key={product.id}
              className="glass-panel product-card"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
            >
              <div className="product-card-inner">
                <h3>{product.title}</h3>
                <p className="product-type">{product.type}</p>
                <div className="status-badge glow-crimson">{product.status}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
