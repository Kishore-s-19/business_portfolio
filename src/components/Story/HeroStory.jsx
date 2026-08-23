import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Sparkles, ArrowUpRight, ShieldCheck } from 'lucide-react';
import siteConfig from '../../config/siteConfig';
import HeroCanvas from '../Hero/HeroCanvas';
import './HeroStory.css';

const previewSlides = [
  {
    id: 1,
    title: "Axon Cognitive Platform",
    category: "AI & Vector Search",
    image: "/projects/project-01.jpg"
  },
  {
    id: 2,
    title: "Nova Architects",
    category: "3D Brand Flagship",
    image: "/projects/project-02.jpg"
  },
  {
    id: 3,
    title: "Aurora Timepieces",
    category: "Luxury E-Commerce",
    image: "/projects/project-04.jpg"
  }
];

export default function HeroStory({ onOpenContact }) {
  const [activeSlide, setActiveSlide] = useState(0);

  // Auto-switch preview slides every 3.5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % previewSlides.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  const handleScrollNext = () => {
    const el = document.getElementById('process-story');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero-story" className="hero-story-section">
      {/* Ambient Neural Particle Canvas */}
      <HeroCanvas />
      
      {/* Background Ambient Grid */}
      <div className="bg-grid-ambient" />

      <div className="hero-story-container container-wide">
        
        {/* Top Status Banner */}
        <div className="hero-story-top font-mono">
          <div className="hero-story-availability">
            <span className="status-dot-pulse" />
            <span>{siteConfig.availability}</span>
          </div>
          <span className="hero-story-loc hide-mobile">EST. 2026 // STUDIO CORE</span>
        </div>

        {/* Sequential Numbered Typographic Story Lines */}
        <div className="hero-story-lines">
          
          {/* Line 01 */}
          <motion.div
            className="story-line-item line-01"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="story-num font-mono">01</span>
            <div className="story-text-wrap">
              <h1 className="story-heading font-display">
                Hello, I'm <span className="story-highlight">{siteConfig.name}</span>!
              </h1>
            </div>
          </motion.div>

          {/* Line 02 */}
          <motion.div
            className="story-line-item line-02"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="story-num font-mono">02</span>
            <div className="story-text-wrap">
              <h2 className="story-heading font-display">
                I <span className="story-serif">design</span> & <span className="story-serif">develop</span>
              </h2>
            </div>
          </motion.div>

          {/* Line 03 */}
          <motion.div
            className="story-line-item line-03"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="story-num font-mono">03</span>
            <div className="story-text-wrap">
              <h2 className="story-heading font-display story-heading-large">
                websites & intelligent software.
              </h2>
            </div>
          </motion.div>

        </div>

        {/* Sub-Statement & Interactive Preview Deck */}
        <motion.div
          className="hero-story-bottom"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Subtitle & Trust */}
          <div className="hero-story-desc">
            <p className="story-sub-text font-sans">
              I also build custom digital products, headless e-commerce, and practical AI automation systems for businesses ready to stand out.
            </p>
            
            <div className="story-action-group">
              <button
                onClick={onOpenContact}
                className="btn-primary font-mono"
                data-cursor="TALK"
              >
                <span>WORK WITH ME</span>
                <ArrowUpRight size={15} />
              </button>

              <button
                onClick={handleScrollNext}
                className="btn-secondary font-mono"
                data-cursor="STORY"
              >
                <span>HOW IT WORKS</span>
                <ArrowDown size={15} />
              </button>
            </div>
          </div>

          {/* Interactive Live Slide Deck */}
          <div className="hero-preview-slider glass-panel">
            <div className="slider-header font-mono">
              <span className="slider-label">FEATURED PRODUCTION</span>
              <span className="slider-counter">0{activeSlide + 1} / 0{previewSlides.length}</span>
            </div>

            <div className="slider-viewport">
              {previewSlides.map((slide, idx) => (
                <div
                  key={slide.id}
                  className={`slider-card ${idx === activeSlide ? 'is-active' : ''}`}
                >
                  <img src={slide.image} alt={slide.title} className="slider-img" />
                  <div className="slider-info">
                    <span className="slider-cat font-mono">{slide.category}</span>
                    <h4 className="slider-title font-display">{slide.title}</h4>
                  </div>
                </div>
              ))}
            </div>

            {/* Slider Dots */}
            <div className="slider-dots">
              {previewSlides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveSlide(idx)}
                  className={`dot-btn ${idx === activeSlide ? 'active' : ''}`}
                  aria-label={`Slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>

        </motion.div>

        {/* Scroll CTA Prompt */}
        <div className="hero-story-scroll-prompt font-mono" onClick={handleScrollNext} data-cursor="SCROLL">
          <span>DISCOVER THE STORY</span>
          <ArrowDown size={14} className="bounce-arrow" />
        </div>

      </div>
    </section>
  );
}
