import React from 'react';
import { motion } from 'framer-motion';
import './Sections.css';

export function WhyRavanCoreSection() {
  const cards = [
    { title: 'PRODUCT FIRST', desc: 'We think beyond features and focus on building useful products.' },
    { title: 'ENGINEERED TO SCALE', desc: 'We design software with scalability and reliability in mind.' },
    { title: 'BUILT BY FOUNDERS', desc: 'A five-founder team focused on building, learning and shipping.' },
    { title: 'LONG-TERM THINKING', desc: 'We build products with the ambition to create lasting value.' },
  ];

  return (
    <section className="section-overlay dark-section" style={{ padding: '8rem 0' }}>
      <div className="container">
        <h2 className="section-title">WHY RAVANCORE?</h2>
        
        <div className="why-grid">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              className="glass-panel why-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.5 }}
            >
              <h3 className="text-gold" style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>{card.title}</h3>
              <p>{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
