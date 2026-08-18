import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import './Sections.css';

export function PhilosophySection() {
  const [radius, setRadius] = useState(250);

  useEffect(() => {
    const handleResize = () => {
      setRadius(window.innerWidth < 768 ? 130 : 250);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const principles = [
    'Vision', 'Strategy', 'Technology', 'Innovation', 'Engineering'
  ];

  return (
    <section className="section-overlay" style={{ minHeight: '120vh', justifyContent: 'center' }}>
      <div className="container" style={{ position: 'relative', height: '600px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        
        <div style={{ textAlign: 'center', position: 'absolute', zIndex: 10 }}>
          <h2 className="section-title text-gold" style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>FIVE MINDS. ONE INTELLIGENCE.</h2>
          <h1 style={{ fontSize: '4rem', letterSpacing: '0.2em' }}>RAVANCORE</h1>
        </div>

        {/* 5 Floating nodes representing principles */}
        {principles.map((principle, index) => {
          const angle = (index / 5) * Math.PI * 2;
          const x = Math.cos(angle) * radius;
          const y = Math.sin(angle) * radius;

          return (
            <motion.div
              key={index}
              className="philosophy-node"
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.8, type: 'spring' }}
              style={{
                position: 'absolute',
                transform: `translate(${x}px, ${y}px)`,
              }}
            >
              <div className="node-glow"></div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
