import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Share2 } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="contact-grid">
          <motion.div 
            className="contact-info"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
          >
            <h3 className="gold-gradient-text serif">Get In Touch</h3>
            <h2>Let's Plan Your Next <br /><span className="serif">VIP Experience</span></h2>
            <p className="description">
              Our team of expert planners is ready to transform your vision into a reality 
              that exceeds every expectation.
            </p>

            <div className="info-items">
              <div className="info-item">
                <Phone className="gold-primary" />
                <div>
                  <h4>Call Us</h4>
                  <p>+91 98765 43210</p>
                </div>
              </div>
              <div className="info-item">
                <Mail className="gold-primary" />
                <div>
                  <h4>Email Us</h4>
                  <p>hello@thespaceart.com</p>
                </div>
              </div>
              <div className="info-item">
                <MapPin className="gold-primary" />
                <div>
                  <h4>Our Studio</h4>
                  <p>Luxury Wing, Downtown, Jubilee Hills, Hyderabad</p>
                </div>
              </div>
            </div>

            <div className="social-links">
              <a href="#">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
              <a href="#">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
              </a>
              <a href="#">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
              </a>
            </div>
          </motion.div>

          <motion.div 
            className="contact-form-container glass-card"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
          >
            <form className="contact-form">
              <div className="form-group">
                <input type="text" placeholder="Full Name" required />
              </div>
              <div className="form-group">
                <input type="email" placeholder="Email Address" required />
              </div>
              <div className="form-group">
                <select required>
                  <option value="" disabled selected>Select Event Type</option>
                  <option value="reception">Grand Reception</option>
                  <option value="sangeet">Sangeet Night</option>
                  <option value="pelli-koduku">Pelli Koduku</option>
                  <option value="haldi">Haldi & Mehandi</option>
                  <option value="mandap">Mandap Making</option>
                </select>
              </div>
              <div className="form-group">
                <textarea placeholder="Your Vision / Message" rows="5"></textarea>
              </div>
              <button type="submit" className="btn-primary full-width">Send Inquiry</button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
