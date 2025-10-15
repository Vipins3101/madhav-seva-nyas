import React from 'react';
import { Mountain, Users, Award, Heart } from 'lucide-react';
import './About.css';

const About = () => {
  const stats = [
    { icon: Mountain, number: '15+', label: 'Premium Chalets' },
    { icon: Users, number: '500+', label: 'Happy Guests' },
    { icon: Award, number: '5', label: 'Star Rating' },
    { icon: Heart, number: '100%', label: 'Satisfaction' }
  ];

  return (
    <section id="about" className="about">
      <div className="container">
        <div className="about-content">
          <div className="about-text">
            <h2 className="section-title">About Karma Chalets</h2>
            <p className="section-subtitle">
              Where luxury meets nature in perfect harmony
            </p>
            
            <div className="about-description">
              <p>
                Nestled in the pristine mountains, Karma Chalets offers an unparalleled 
                luxury experience surrounded by breathtaking natural beauty. Our carefully 
                designed chalets provide the perfect blend of modern comfort and rustic charm.
              </p>
              
              <p>
                Each chalet is thoughtfully crafted with premium amenities, ensuring every 
                guest enjoys a memorable stay. From panoramic mountain views to world-class 
                service, we create experiences that last a lifetime.
              </p>
            </div>
            
            <div className="about-features">
              <div className="feature-item">
                <div className="feature-icon">
                  <Mountain size={24} />
                </div>
                <div className="feature-content">
                  <h4>Mountain Views</h4>
                  <p>Breathtaking panoramic views from every chalet</p>
                </div>
              </div>
              
              <div className="feature-item">
                <div className="feature-icon">
                  <Heart size={24} />
                </div>
                <div className="feature-content">
                  <h4>Luxury Amenities</h4>
                  <p>Premium facilities for ultimate comfort</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="about-image">
            <div className="image-placeholder">
              <Mountain size={80} />
              <p>Mountain Chalet View</p>
            </div>
          </div>
        </div>
        
        <div className="stats-section">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-item">
                <div className="stat-icon">
                  <stat.icon size={32} />
                </div>
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;