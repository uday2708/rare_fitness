import React, { useRef, useState, useEffect } from 'react';

// LazyMap – renders the Google Maps iframe only after the component becomes visible in the viewport.
const LazyMap = () => {
  const containerRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
          }
        });
      },
      { rootMargin: '200px' }
    );
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="map-container glass-card" ref={containerRef}>
      {isVisible && (
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3839.1!2d78.0368!3d15.8281!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bb5dfad1e83d0e3%3A0x3c43ab93bef2bde2!2sRARE%20FITNESS!5e0!3m2!1sen!2sin!4v1716183204991!5m2!1sen!2sin"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          loading="lazy"
          allowFullScreen=""
          referrerPolicy="no-referrer-when-downgrade"
          title="Rare Fitness Kurnool Location"
        />
      )}
    </div>
  );
};

export default LazyMap;
