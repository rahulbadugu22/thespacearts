import React from 'react';
import { motion } from 'framer-motion';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-overlay"></div>
      
      {/* Decorative Sparkle Ring */}
      <div className="sparkle-ring"></div>
      
      <div className="hero-content container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <h2 className="serif gold-gradient-text subtitle">Crafting Unforgettable Moments</h2>
          <h1 className="main-title">
            <span className="script-font gold-gradient-text">The Space Art</span> <br />
            <span className="serif">Event Planner</span>
          </h1>
          <p className="description">
            Experience the pinnacle of luxury event planning. From intimate VIP gatherings
            to grand celebrations, we bring your vision to life with unparalleled elegance.
          </p>
          <div className="hero-actions">
            <motion.a
              href="#events"
              className="btn-outline"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Explore Events
            </motion.a>
            <motion.a
              href="#contact"
              className="btn-primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Get a Quote
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Decorative Elements */}
      <div className="scroll-indicator">
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="mouse"
        >
          <div className="wheel"></div>
        </motion.div>
        <span>Scroll Down</span>
      </div>
    </section>
  );
};

export default Hero;
