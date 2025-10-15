import React, { useState } from 'react';
import { Mountain, Home, Camera, ChevronLeft, ChevronRight, X } from 'lucide-react';
import './Gallery.css';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const galleryImages = [
    {
      id: 1,
      title: 'Mountain View Chalet',
      category: 'Exterior',
      placeholder: <Mountain size={60} />
    },
    {
      id: 2,
      title: 'Luxury Living Room',
      category: 'Interior',
      placeholder: <Home size={60} />
    },
    {
      id: 3,
      title: 'Master Bedroom',
      category: 'Interior',
      placeholder: <Home size={60} />
    },
    {
      id: 4,
      title: 'Mountain Peak View',
      category: 'View',
      placeholder: <Mountain size={60} />
    },
    {
      id: 5,
      title: 'Dining Area',
      category: 'Interior',
      placeholder: <Home size={60} />
    },
    {
      id: 6,
      title: 'Sunset View',
      category: 'View',
      placeholder: <Camera size={60} />
    },
    {
      id: 7,
      title: 'Bathroom Suite',
      category: 'Interior',
      placeholder: <Home size={60} />
    },
    {
      id: 8,
      title: 'Garden View',
      category: 'Exterior',
      placeholder: <Mountain size={60} />
    }
  ];

  const categories = ['All', 'Exterior', 'Interior', 'View'];

  const [activeCategory, setActiveCategory] = useState('All');

  const filteredImages = activeCategory === 'All' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === activeCategory);

  const openModal = (image, index) => {
    setSelectedImage(image);
    setCurrentIndex(index);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  const nextImage = () => {
    const nextIndex = (currentIndex + 1) % filteredImages.length;
    setCurrentIndex(nextIndex);
    setSelectedImage(filteredImages[nextIndex]);
  };

  const prevImage = () => {
    const prevIndex = currentIndex === 0 ? filteredImages.length - 1 : currentIndex - 1;
    setCurrentIndex(prevIndex);
    setSelectedImage(filteredImages[prevIndex]);
  };

  return (
    <section id="gallery" className="gallery">
      <div className="container">
        <div className="gallery-header">
          <h2 className="section-title">Gallery</h2>
          <p className="section-subtitle">
            Take a virtual tour of our beautiful chalets
          </p>
        </div>

        <div className="gallery-filters">
          {categories.map(category => (
            <button
              key={category}
              className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="gallery-grid">
          {filteredImages.map((image, index) => (
            <div
              key={image.id}
              className="gallery-item"
              onClick={() => openModal(image, index)}
            >
              <div className="image-placeholder">
                {image.placeholder}
              </div>
              <div className="image-overlay">
                <div className="image-info">
                  <h4>{image.title}</h4>
                  <span className="category">{image.category}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedImage && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>
              <X size={24} />
            </button>
            
            <button className="modal-nav prev" onClick={prevImage}>
              <ChevronLeft size={24} />
            </button>
            
            <button className="modal-nav next" onClick={nextImage}>
              <ChevronRight size={24} />
            </button>
            
            <div className="modal-image">
              <div className="image-placeholder large">
                {selectedImage.placeholder}
              </div>
              <div className="modal-info">
                <h3>{selectedImage.title}</h3>
                <span className="category">{selectedImage.category}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;