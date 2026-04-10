import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-logo">
            <h2 className="serif gold-gradient-text">The Space Art</h2>
            <p>Crafting Elegance, One Event at a Time.</p>
          </div>
          <div className="footer-links">
            <div className="link-group">
              <h4>Navigation</h4>
              <a href="#home">Home</a>
              <a href="#events">Events</a>
              <a href="#gallery">Gallery</a>
              <a href="#contact">Contact</a>
            </div>
            <div className="link-group">
              <h4>Events</h4>
              <a href="#">Reception</a>
              <a href="#">Sangeet</a>
              <a href="#">Mandap</a>
              <a href="#">Pre-Wedding</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 The Space Art Event Planner. All Rights Reserved.</p>
          <p>Designed for VIP Experiences</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
