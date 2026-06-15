import React from 'react';
import { motion } from 'framer-motion';
import { membershipPlans } from '../data/mockData';
import PricingCard from './PricingCard';
import './Membership.css';

const Membership = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.2 } 
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <section id="membership" className="section-padding membership-section">
      <div className="container">
        <motion.div 
          className="section-title"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2>Membership <span>Plans</span></h2>
          <p>Choose the perfect plan for your fitness journey. We offer flexible options to suit your needs and commitment level.</p>
        </motion.div>
        
        <motion.div 
          className="membership-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
        {membershipPlans.map((plan) => (
          <motion.div 
            key={plan.id} 
            variants={cardVariants}
            animate={plan.recommended ? {
              boxShadow: [
                "0 15px 40px rgba(255, 214, 10, 0.1)",
                "0 15px 50px rgba(255, 214, 10, 0.3)",
                "0 15px 40px rgba(255, 214, 10, 0.1)"
              ]
            } : {}}
            transition={plan.recommended ? { duration: 2, repeat: Infinity, ease: "easeInOut" } : {}}
            style={plan.recommended ? { borderRadius: '24px' } : {}}
          >
            <PricingCard
              name={plan.name}
              duration={plan.duration}
              price={plan.price}
              features={plan.features}
              recommended={plan.recommended}
            />
          </motion.div>
        ))}
      </motion.div>
      </div>
    </section>
  );
};

export default Membership;
