import React from 'react';
import { 
  Wifi, 
  Car, 
  Utensils, 
  Dumbbell, 
  Spa, 
  Mountain, 
  Coffee, 
  Shield,
  Users,
  Star
} from 'lucide-react';
import './Services.css';

const Services = () => {
  const services = [
    {
      icon: Wifi,
      title: 'Free WiFi',
      description: 'High-speed internet throughout the property'
    },
    {
      icon: Car,
      title: 'Free Parking',
      description: 'Complimentary parking for all guests'
    },
    {
      icon: Utensils,
      title: 'Fine Dining',
      description: 'Gourmet meals prepared by expert chefs'
    },
    {
      icon: Dumbbell,
      title: 'Fitness Center',
      description: 'State-of-the-art gym equipment'
    },
    {
      icon: Spa,
      title: 'Spa Services',
      description: 'Relaxing spa treatments and massages'
    },
    {
      icon: Mountain,
      title: 'Mountain Tours',
      description: 'Guided tours of scenic mountain trails'
    },
    {
      icon: Coffee,
      title: 'Room Service',
      description: '24/7 room service for your convenience'
    },
    {
      icon: Shield,
      title: 'Security',
      description: '24/7 security and surveillance'
    },
    {
      icon: Users,
      title: 'Concierge',
      description: 'Personal concierge service'
    },
    {
      icon: Star,
      title: 'Premium Rooms',
      description: 'Luxuriously appointed accommodations'
    }
  ];

  return (
    <section id="services" className="services">
      <div className="container">
        <div className="services-header">
          <h2 className="section-title">Our Services & Amenities</h2>
          <p className="section-subtitle">
            Everything you need for a perfect mountain getaway
          </p>
        </div>
        
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">
                <service.icon size={32} />
              </div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
            </div>
          ))}
        </div>
        
        <div className="services-cta">
          <h3>Ready to Experience Luxury?</h3>
          <p>Book your stay now and enjoy all these premium amenities</p>
          <button className="cta-button">
            Book Your Stay
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;