import React from 'react';
import { Check } from 'lucide-react';
import './Cards.css';

const PricingCard = ({ name, duration, price, features, recommended }) => {
  return (
    <div className={`glass-card pricing-card ${recommended ? 'recommended' : ''}`}>
      {recommended && <div className="recommended-badge">Most Popular</div>}
      <h3 className="plan-name">{name}</h3>
      <div className="plan-price">
        <h4>{price}</h4>
        <span>/ {duration}</span>
      </div>
      <ul className="plan-features">
        {features.map((feature, index) => (
          <li key={index}>
            <Check size={20} className="feature-icon" />
            {feature}
          </li>
        ))}
      </ul>
      <a href="#contact" className={recommended ? 'btn btn-primary w-100' : 'btn btn-outline w-100'}>
        Join Now
      </a>
    </div>
  );
};

export default PricingCard;
