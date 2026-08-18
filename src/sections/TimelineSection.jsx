import React from 'react';
import { motion } from 'framer-motion';
import './Sections.css';

export function TimelineSection() {
  const milestones = [
    { num: '01', title: 'THE IDEA', desc: 'Five founders come together around a shared vision.' },
    { num: '02', title: 'THE CORE', desc: 'RavanCore is established.' },
    { num: '03', title: 'THE BUILD', desc: 'The first products begin taking shape.' },
    { num: '04', title: 'THE LAUNCH', desc: 'Products move from ideas into the real world.' },
    { num: '05', title: 'THE FUTURE', desc: 'A growing ecosystem of SaaS products.' }
  ];

  return (
    <section className="section-overlay" style={{ padding: '8rem 0' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        <h2 className="section-title center" style={{ marginBottom: '4rem' }}>THE JOURNEY HAS JUST BEGUN.</h2>
        
        <div className="timeline-container">
          <div className="timeline-line"></div>
          {milestones.map((item, index) => (
            <motion.div
              key={index}
              className="timeline-item"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
            >
              <div className="timeline-num text-gold">{item.num}</div>
              <div className="timeline-content glass-panel">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
