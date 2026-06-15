import React from 'react';
import { MapPin, Clock, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';
  import LazyMap from './LazyMap';

const Contact = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="contact" className="section-padding contact-section">
      <div className="container contact-container">
        <motion.div 
          className="section-title"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <h2>Get In <span>Touch</span></h2>
          <p>Ready to start your fitness journey? Visit us or drop a message to know more about our programs and pricing.</p>
        </motion.div>

        <motion.div 
          className="contact-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
        <div className="contact-info">
          <motion.div className="info-item glass-card" variants={itemVariants} whileHover={{ y: -5, borderColor: 'var(--neon-red-glow)' }}>
            <div className="info-icon">
              <MapPin size={24} />
            </div>
            <div className="info-item-content">
              <h4>Location</h4>
              <p>1ST FLOOR, RCNR COMPLEX, Nandikotkur Rd, Venkatadri Nagar, Sree Rama Nagar, Kurnool, Andhra Pradesh 518002</p>
            </div>
          </motion.div>
          
          <motion.div className="info-item glass-card" variants={itemVariants} whileHover={{ y: -5, borderColor: 'var(--neon-red-glow)' }}>
            <div className="info-icon">
              <Clock size={24} />
            </div>
            <div className="info-item-content">
              <h4>Timing</h4>
              <p>Open Daily<br />Until 9:30 PM</p>
            </div>
          </motion.div>
          
          <motion.div className="info-item glass-card" variants={itemVariants} whileHover={{ y: -5, borderColor: 'var(--neon-red-glow)' }}>
            <div className="info-icon">
              <MessageCircle size={24} />
            </div>
            <div className="info-item-content">
              <h4>Contact</h4>
              <div className="contact-actions">
                <a href="https://wa.me/9109849855147?text=Hi%2C%20I%20want%20to%20know%20more%20about%20Rare%20Fitness%20programs!" className="btn btn-primary" target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
                <a href="https://maps.google.com/?q=Rare+Fitness+Kurnool" className="btn btn-outline" target="_blank" rel="noopener noreferrer">
                  Google Maps
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        <LazyMap />
      </motion.div>
      </div>
    </section>
  );
};

export default Contact;
