import React from 'react';
import './Cards.css';

const ProgramCard = ({ title, description, icon: Icon }) => {
  return (
    <div className="glass-card program-card">
      <div className="program-icon">
        {Icon && <Icon size={36} />}
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
};

export default ProgramCard;
