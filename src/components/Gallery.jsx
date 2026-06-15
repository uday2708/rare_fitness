import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Gallery.css';
import heroImg from '../assets/hero_background.png';
import gal1 from '../assets/gallery_1.png';
import gal2 from '../assets/gallery_2.png';

const Gallery = () => {
  const [imgErrors, setImgErrors] = React.useState({});
  const [selectedImg, setSelectedImg] = React.useState(null);

  const images = [
    gal1,
    gal2,
    heroImg,
    'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=600&h=800&auto=format&fit=crop', 
    'https://images.unsplash.com/photo-1596357395217-80de13130e92?q=80&w=800&auto=format',
    'https://images.unsplash.com/photo-1534258936925-c58bed479fcb?q=80&w=800&h=600&auto=format&fit=crop'
  ];

  const handleImageError = (index) => {
    setImgErrors(prev => ({ ...prev, [index]: true }));
  };

  return (
    <section id="gallery" className="section-padding">
      <div className="container">
        <motion.div 
        className="section-title"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <h2>Gym <span>Gallery</span></h2>
        <p>Take a look inside Rare Fitness. Our facility is equipped with top-tier machines in a clean, motivating environment.</p>
      </motion.div>
      
      <div className="gallery-masonry">
        {images.map((src, index) => (
          <motion.div 
            key={index} 
            className="gallery-item glass-card"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: (index % 3) * 0.15 }}
            onClick={() => setSelectedImg(src)}
            style={{ cursor: 'pointer' }}
          >
            <img 
              src={imgErrors[index] ? 'https://placehold.co/800x600/111111/ff2d55?text=Rare+Fitness' : src} 
              alt={`Gym area ${index + 1}`} 
              loading="lazy" 
              onError={() => handleImageError(index)}
            />
            <div className="gallery-overlay">
              <span>View Image</span>
            </div>
          </motion.div>
        ))}
        </div>
        
        <AnimatePresence>
          {selectedImg && (
            <motion.div 
              className="lightbox"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedImg(null)}
            >
              <img src={selectedImg} alt="Enlarged Gym Photo" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Gallery;
