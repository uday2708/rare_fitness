import React from 'react';
import { motion } from 'framer-motion';
import { programsData } from '../data/mockData';
import ProgramCard from './ProgramCard';
import './Programs.css';

const Programs = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.15 } 
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <section id="programs" className="section-padding">
      <div className="container">
        <motion.div 
          className="section-title"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2>Our <span>Programs</span></h2>
          <p>Choose from a variety of training programs designed to help you achieve your specific fitness goals, no matter your current level.</p>
        </motion.div>
        
        <motion.div 
          className="programs-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {programsData.map((program) => (
            <motion.div key={program.id} variants={cardVariants}>
              <ProgramCard 
                title={program.title}
                description={program.description}
                icon={program.icon}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Programs;
