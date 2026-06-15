import React from 'react';
import { Star } from 'lucide-react';
import './Cards.css';

const ReviewCard = ({ name, review, rating }) => {
  return (
    <div className="glass-card review-card">
      <div className="stars">
        {[...Array(rating)].map((_, i) => (
          <Star key={i} size={20} fill="var(--accent-yellow)" color="var(--accent-yellow)" />
        ))}
      </div>
      <p className="review-text">"{review}"</p>
      <h4 className="reviewer-name">- {name}</h4>
    </div>
  );
};

export default ReviewCard;
