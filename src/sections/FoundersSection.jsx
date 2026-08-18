import React from 'react';
import { motion } from 'framer-motion';
import './Sections.css';
import './Cards.css'; // We will create this for specific card styles

export function FoundersSection() {
  const founders = [
    { id: 1, title: 'Founder 01' },
    { id: 2, title: 'Founder 02' },
    { id: 3, title: 'Founder 03' },
    { id: 4, title: 'Founder 04' },
    { id: 5, title: 'Founder 05' },
  ];

  return (
    <section id="team" className="section-overlay">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 className="section-title">FIVE MINDS. ONE CORE.</h2>
          <p className="section-subtitle center">
            Five founders. One shared vision. A company built around product, technology and execution.
          </p>
        </div>

        <div className="founders-grid">
          {founders.map((founder, index) => (
            <motion.div 
              key={founder.id}
              className="glass-panel founder-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <h3>{founder.title}</h3>
              <div className="founder-card-glow"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
