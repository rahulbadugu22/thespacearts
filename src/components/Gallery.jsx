import React from 'react';
import { motion } from 'framer-motion';
import './Gallery.css';

const images = [
  'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&q=80&w=800',
];

const Gallery = () => {
  return (
    <section id="gallery" className="gallery">
      <div className="container">
        <div className="section-header">
          <motion.h3 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="gold-gradient-text serif"
          >
            Visual Journey
          </motion.h3>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            Memories We've Created
          </motion.h2>
          <div className="divider"></div>
        </div>

        <div className="gallery-grid">
          {images.map((img, index) => (
            <motion.div 
              key={index}
              className="gallery-item"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
            >
              <img src={img} alt={`Gallery ${index}`} />
              <div className="img-overlay">
                <span className="serif">View Project</span>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="gallery-action">
          <p className="description">Plus 50+ more stunning weddings & events</p>
          <a href="#" className="btn-outline">View Full Portfolio</a>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
