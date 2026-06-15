import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './BMICalculator.css';

const BMICalculator = () => {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [bmi, setBmi] = useState(null);
  const [message, setMessage] = useState('');

  const calculateBmi = (e) => {
    e.preventDefault();
    if (weight === 0 || height === 0) {
      alert('Please enter a valid weight and height');
    } else {
      const heightInMeters = height / 100;
      const bmiValue = (weight / (heightInMeters * heightInMeters)).toFixed(1);
      setBmi(bmiValue);

      if (bmiValue < 18.5) {
        setMessage('Underweight');
      } else if (bmiValue >= 18.5 && bmiValue < 24.9) {
        setMessage('Normal Weight');
      } else if (bmiValue >= 25 && bmiValue < 29.9) {
        setMessage('Overweight');
      } else {
        setMessage('Obese');
      }
    }
  };

  return (
    <section id="bmi" className="section-padding bmi-section">
      <div className="container bmi-container">
        <motion.div 
          className="bmi-content glass-card"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
        >
          <h2>Calculate Your <span>BMI</span></h2>
          <p>Use our BMI calculator to check your body mass index and find out if you're at a healthy weight.</p>
          <form onSubmit={calculateBmi} className="bmi-form">
            <div className="input-group">
              <input 
                type="number" 
                placeholder="Weight (kg)" 
                value={weight} 
                onChange={(e) => setWeight(e.target.value)} 
                required
              />
              <input 
                type="number" 
                placeholder="Height (cm)" 
                value={height} 
                onChange={(e) => setHeight(e.target.value)} 
                required
              />
            </div>
            <motion.button 
              type="submit" 
              className="btn btn-primary"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Calculate Now
            </motion.button>
          </form>

          {bmi && (
            <motion.div 
              className="bmi-result"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', stiffness: 200 }}
            >
              <h3>Your BMI is: <span>{bmi}</span></h3>
              <p>Category: <span className="highlight">{message}</span></p>
            </motion.div>
          )}
        </motion.div>
        <div className="bmi-image">
          <img src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=800&auto=format&fit=crop" alt="BMI Calculator" />
        </div>
      </div>
    </section>
  );
};

export default BMICalculator;
