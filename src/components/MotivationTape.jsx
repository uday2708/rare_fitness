import React from 'react';
import './MotivationTape.css';

const phrases = [
  'RARE FITNESS',
  'RARE MODE',
  'NEVER QUIT',
  'TRAIN HARD',
  'NO EXCUSES',
  'STAY STRONG',
  'PUSH LIMITS',
];

// Repeat enough times to fill well beyond viewport
const trackItems = [...phrases, ...phrases, ...phrases, ...phrases, ...phrases, ...phrases];

const MotivationTape = () => (
  <div className="tape-wrapper">
    <div className="tape-track">
      {[0, 1].map((copy) => (
        <div className="tape-inner" key={copy} aria-hidden={copy === 1}>
          {/* The rope is INSIDE tape-inner so it scrolls with the cards */}
          <div className="tape-rope" />
          {trackItems.map((text, idx) => (
            <span
              className="tape-card"
              key={idx}
              style={{ '--i': idx % phrases.length }}
            >
              {text}
            </span>
          ))}
        </div>
      ))}
    </div>
  </div>
);

export default MotivationTape;
