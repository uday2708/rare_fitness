import React from 'react';
import { motion } from 'framer-motion';
import './Reviews.css';

const reasons = [
  { id: 1, title: 'Modern Equipment', desc: 'Train with the latest, high-end fitness machines and heavy free weights.' },
  { id: 2, title: 'Expert Trainers', desc: 'Our certified trainers will guide you to reach your maximum potential.' },
  { id: 3, title: 'Clean Environment', desc: 'We maintain impeccable hygiene standards for a premium experience.' },
  { id: 4, title: 'Flexible Timings', desc: 'Workout on your schedule with our extended gym hours.' },
  { id: 5, title: 'Strength & Transformation', desc: 'A dedicated focus on bodybuilding, strength, and total transformations.' }
];

const Reviews = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.2 } 
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5, type: 'spring' } }
  };

  return (
    <section id="reviews" className="section-padding reviews-section">
      <div className="container">
        <motion.div 
          className="section-title"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2>Why Choose <span>Rare Fitness</span></h2>
          <p>Experience the ultimate training environment designed for those who are serious about their goals.</p>
        </motion.div>
      
        <motion.div 
          className="reviews-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {reasons.map((reason) => (
            <motion.div 
              key={reason.id} 
              variants={cardVariants}
              whileHover={{ scale: 1.05 }}
              className="glass-card"
              style={{ padding: '2rem', textAlign: 'center', borderRadius: '15px' }}
            >
              <h3 style={{ color: 'var(--accent-red)', marginBottom: '1rem' }}>{reason.title}</h3>
              <p style={{ color: 'var(--text-secondary)' }}>{reason.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Reviews;
