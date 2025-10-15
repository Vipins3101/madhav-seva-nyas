import React from 'react';
import { ArrowRight, Star, MapPin } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-background">
        <div className="hero-overlay"></div>
      </div>
      
      <div className="hero-content">
        <div className="container">
          <div className="hero-text">
            <h1 className="hero-title">
              Experience Luxury in the
              <span className="highlight"> Mountains</span>
            </h1>
            <p className="hero-subtitle">
              Discover our premium chalets nestled in the heart of nature, 
              offering unparalleled comfort and breathtaking views.
            </p>
            
            <div className="hero-features">
              <div className="feature">
                <Star className="feature-icon" />
                <span>5-Star Luxury</span>
              </div>
              <div className="feature">
                <MapPin className="feature-icon" />
                <span>Prime Location</span>
              </div>
            </div>
            
            <div className="hero-buttons">
              <button className="btn-primary">
                Book Your Stay
                <ArrowRight className="btn-icon" />
              </button>
              <button className="btn-secondary">
                View Gallery
              </button>
            </div>
          </div>
        </div>
      </div>
      
      <div className="hero-scroll">
        <div className="scroll-indicator">
          <div className="scroll-line"></div>
          <span>Scroll Down</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;