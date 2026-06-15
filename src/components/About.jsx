import React from 'react';
import { motion } from 'framer-motion';
import AnimatedCounter from './AnimatedCounter';
import './About.css';
import gallery1 from '../assets/gallery_1.png';

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.2 } 
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6 } }
  };

  return (
    <section id="about" className="section-padding about-section">
      <div className="container about-container">
        <motion.div 
          className="about-image-column"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="glass-card image-card">
            <img 
              src={gallery1} 
              alt="Rare Fitness Gym Interior" 
            />
          </div>
          
          <div className="stats-row">
            <div className="stat-item">
              <AnimatedCounter to={50} suffix="+" />
              <p>Machines</p>
            </div>
            <div className="stat-item">
              <AnimatedCounter to={15} suffix="+" />
              <p>Trainers</p>
            </div>
            <div className="stat-item">
              <AnimatedCounter to={100} suffix="%" />
              <p>Results</p>
            </div>
          </div>
        </motion.div>
        
        <motion.div 
          className="about-content"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div className="section-title" style={{ textAlign: 'left', marginBottom: '2rem' }} variants={itemVariants}>
            <h2>About <span>Rare Fitness</span></h2>
          </motion.div>
          <motion.p className="lead-text" variants={itemVariants}>
            Welcome to Rare Fitness, Kurnool's premier destination for health and wellness. 
            We are dedicated to providing a superior fitness experience for our community.
          </motion.p>
          
          <motion.ul className="about-features" variants={containerVariants}>
            {[
              { icon: '✨', title: 'Clean Environment', desc: 'We maintain the highest standards of hygiene and cleanliness for your safety and comfort.' },
              { icon: '🤝', title: 'Friendly Trainers', desc: 'Our expert trainers are always ready to guide, motivate, and support your fitness journey.' },
              { icon: '🏋️‍♂️', title: 'Modern Equipment', desc: 'Train with state-of-the-art machines and heavy free weights suited for all fitness levels.' },
              { icon: '🔥', title: 'Positive Atmosphere', desc: 'Join a community of like-minded individuals in a highly motivating and energetic space.' }
            ].map((feature, idx) => (
              <motion.li key={idx} variants={itemVariants} whileHover={{ x: 10 }}>
                <div className="feature-icon">{feature.icon}</div>
                <div>
                  <h4>{feature.title}</h4>
                  <p>{feature.desc}</p>
                </div>
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
