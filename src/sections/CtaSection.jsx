import React from 'react';
import { motion } from 'framer-motion';
import './Sections.css';

export function CtaSection() {
  return (
    <section id="contact" className="section-overlay cta-section" style={{ minHeight: '100vh', justifyContent: 'center' }}>
      <div className="container" style={{ textAlign: 'center', position: 'relative', zIndex: 20 }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="section-title" style={{ fontSize: 'clamp(2rem, 5vw, 4rem)', marginBottom: '2rem' }}>
            READY TO BUILD THE NEXT KINGDOM?
          </h1>
          <p className="section-subtitle center" style={{ fontSize: '1.25rem', maxWidth: '700px' }}>
            Have an idea, a problem worth solving, or a product you want to build? Let's create something powerful.
          </p>
          
          <div className="hero-ctas" style={{ justifyContent: 'center', marginTop: '3rem' }}>
            <button className="btn btn-primary" style={{ padding: '1.5rem 3rem', fontSize: '1rem' }}>Start a Conversation</button>
            <button className="btn btn-secondary" style={{ padding: '1.5rem 3rem', fontSize: '1rem' }}>Explore RavanCore</button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
