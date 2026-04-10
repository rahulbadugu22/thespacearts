import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Heart, Users, Music, Star } from 'lucide-react';
import './EventShowcase.css';

const events = [
  {
    title: 'Grand Reception',
    description: 'A grand finale to your wedding story with cinematic decor and VIP hospitality.',
    icon: <Users size={32} />,
    image: '/grandreception.jpeg'
  },
  {
    title: 'Sangeet Night',
    description: 'Electric atmosphere, dynamic lighting, and a night of soulful performances.',
    icon: <Music size={32} />,
    image: '/sangeethnight.jpeg'
  },
  {
    title: 'Pelli Koduku',
    description: 'Traditional bride making ceremony with a touch of modern sophistication.',
    icon: <Star size={32} />,
    image: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: 'Haldi & Mehandi',
    description: 'Vibrant colors and intricate designs for the most soulful pre-wedding rituals.',
    icon: <Sparkles size={32} />,
    image: '/haldhi.jpeg'
  },
  {
    title: 'Mandap Making',
    description: 'Exquisite floral arrangements and architectural marvels for your sacred vows.',
    icon: <Heart size={32} />,
    image: '/mandap.jpeg'
  }
];

const EventShowcase = () => {
  return (
    <section id="events" className="event-showcase">
      <div className="container">
        <div className="section-header">
          <motion.h3
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="gold-gradient-text serif"
          >
            Our Masterpiece Services
          </motion.h3>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            Signature Events & Planning
          </motion.h2>
          <div className="divider"></div>
        </div>

        <div className="event-grid">
          {events.map((event, index) => (
            <motion.div
              key={index}
              className="event-card glass-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="card-image">
                <img src={event.image} alt={event.title} />
                <div className="card-overlay"></div>
                <div className="card-icon">{event.icon}</div>
              </div>
              <div className="card-content">
                <h3 className="serif">{event.title}</h3>
                <p>{event.description}</p>
                <a href="#contact" className="learn-more">Inquire Now →</a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EventShowcase;
