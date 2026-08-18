import React from 'react';
import { motion } from 'framer-motion';
import './Sections.css';

export function CapabilitiesSection() {
  const capabilities = [
    'Product Strategy',
    'UI / UX',
    'Software Engineering',
    'SaaS Architecture',
    'Cloud & Infrastructure',
    'AI & Automation',
    'Data & Analytics',
    'Product Development'
  ];

  return (
    <section className="section-overlay" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
      <div className="container">
        <h2 className="section-title">FROM IDEA TO PRODUCT.</h2>
        
        <div className="capabilities-ecosystem">
          {capabilities.map((cap, index) => (
            <motion.div
              key={index}
              className="capability-node glass-panel"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.05, backgroundColor: 'rgba(212, 175, 55, 0.1)', borderColor: 'rgba(212, 175, 55, 0.5)' }}
            >
              <span className="node-dot"></span>
              <h4>{cap}</h4>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
