import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-container">
        {/* Background decorative elements */}
        <div className="hero-bg-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
        </div>

        {/* Main content */}
        <div className="hero-content">
          <div className="hero-text">
            <span className="hero-eyebrow">Nueva Colección 2026</span>
            <h1 className="hero-title">
              <span className="title-line">Gluban</span>
              <span className="title-line">Shop</span>
            </h1>
            <p className="hero-description">
              Esencia que marcan tu estilo.
            </p>
            <div className="hero-cta">
              <button className="btn btn-primary">
                Explorar Colección
              </button>
              <button className="btn btn-secondary">
                Ver Lookbook
              </button>
            </div>
          </div>

          {/* Image side */}
          <div className="hero-visual">
            <div className="hero-image-container">
              <img 
                src="/camiseta.png" 
                alt="Camiseta Gluban Shop" 
                className="hero-image"
              />
              <div className="floating-label floating-label-1">
                <span>100%</span>
                <span>Original</span>
              </div>
              <div className="floating-label floating-label-2">
                <span>Edición</span>
                <span>Limitada</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom info bar */}
        <div className="hero-info-bar">
          <div className="info-item">
            <span className="info-icon">↓</span>
            <span className="info-text">Envío gratis +$50</span>
          </div>
          <div className="info-item">
            <span className="info-icon">↻</span>
            <span className="info-text">Devolución 30 días</span>
          </div>
          <div className="info-item">
            <span className="info-icon">✓</span>
            <span className="info-text">Autenticidad garantizada</span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="scroll-indicator">
        <span>Scroll</span>
        <div className="scroll-line"></div>
      </div>
    </section>
  );
};

export default Hero;