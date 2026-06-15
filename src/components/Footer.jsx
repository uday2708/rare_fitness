import React from 'react';
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa';
import { motion } from 'framer-motion';
import './Footer.css';
import logo from '../assets/rare_fitness_logo.png';

const Footer = () => {
  return (
    <footer className="footer section-padding">
      <div className="container footer-container">
        <motion.div 
          className="footer-col"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <a href="#home" className="logo">
            <img src={logo} alt="Rare Fitness Logo" style={{ height: '50px' }} />
          </a>
          <p className="footer-about">
            Premium fitness center in Kurnool. Transform your body and build your strength with our modern equipment and friendly trainers.
          </p>
          <div className="social-icons">
            <a href="#" className="social-icon"><FaFacebook size={20} /></a>
            <a href="#" className="social-icon"><FaInstagram size={20} /></a>
            <a href="#" className="social-icon"><FaTwitter size={20} /></a>
            <a href="#" className="social-icon"><FaYoutube size={20} /></a>
          </div>
        </motion.div>
        
        <motion.div 
          className="footer-col"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About Us</a></li>
            <li><a href="#programs">Programs</a></li>
            <li><a href="#membership">Membership</a></li>
          </ul>
        </motion.div>
        
        <motion.div 
          className="footer-col"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <h4>Support</h4>
          <ul>
            <li><a href="#gallery">Gallery</a></li>
            <li><a href="#reviews">Reviews</a></li>
            <li><a href="#contact">Contact</a></li>
            <li><a href="#">Privacy Policy</a></li>
          </ul>
        </motion.div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Rare Fitness. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
