import React from 'react';
import { motion } from 'framer-motion';
import './Sections.css';
import './Video.css';

export function BrandStorySection() {
  return (
    <section id="about" className="section-overlay dark-section" style={{ position: 'relative', overflow: 'hidden' }}>
      
      {/* Animated CSS Background Layer (Simulating Video) */}
      <div className="bg-video-container">
        <div className="cinematic-bg-layer"></div>
        <div className="cinematic-particles"></div>
        <div className="cinematic-glow-core"></div>
        <div className="bg-video-overlay"></div>
      </div>

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          style={{ maxWidth: '600px' }}
        >
          <h2 className="section-title">THE KINGDOM BEGINS WITH AN IDEA.</h2>
          <p style={{ marginBottom: '1.5rem' }}>
            RavanCore is a software company founded by <strong className="text-primary">five people with one shared ambition — to build products that matter.</strong>
          </p>
          <p style={{ marginBottom: '1.5rem' }}>
            We design and develop SaaS products and software solutions that combine technology, usability and strong product thinking.
          </p>
          <p>
            Our goal is not simply to build software.
          </p>
          <p className="text-gold" style={{ fontSize: '1.25rem', fontWeight: 600, marginTop: '1rem' }}>
            We build products people can rely on.
          </p>
        </motion.div>
        
        {/* The 3D nodes representing the 5 founders will be visible on the right through the transparent canvas */}
      </div>
    </section>
  );
}
