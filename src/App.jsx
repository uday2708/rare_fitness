import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Programs from './components/Programs';
import Membership from './components/Membership';
import Gallery from './components/Gallery';
import Reviews from './components/Reviews';
import BMICalculator from './components/BMICalculator';
import Contact from './components/Contact';
import Footer from './components/Footer';
import MouseGlow from './components/MouseGlow';
import ScrollProgress from './components/ScrollProgress';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import PageLoader from './components/PageLoader';

  import MotivationTape from './components/MotivationTape';
  
  function App() {
  return (
    <>
      <PageLoader />
      <ScrollProgress />
      <MouseGlow />
      <Navbar />
      <MotivationTape />
      <main>
        <Hero />
        <About />
        <div className="neon-divider"></div>
        <Programs />
        <div className="neon-divider"></div>
        <Membership />
        <Gallery />
        <div className="neon-divider"></div>
        <Reviews />
        <BMICalculator />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}

export default App;
