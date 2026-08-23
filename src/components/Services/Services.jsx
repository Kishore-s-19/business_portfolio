import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, ArrowRight } from 'lucide-react';
import services from '../../data/services';
import './Services.css';

export default function Services() {
  const [activeRow, setActiveRow] = useState(0);

  const handleContactClick = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="services" className="services-section section-padding">
      <div className="container-wide">
        
        {/* Section Header */}
        <div className="services-section-header">
          <div className="section-tag-row">
            <span className="label-tag">[ 03 / WHAT I BUILD ]</span>
            <span className="services-meta-tag font-mono">END-TO-END BUSINESS OFFERS</span>
          </div>

          <h2 className="services-title font-display">
            WHAT I CAN BUILD FOR YOUR BUSINESS.
          </h2>
          <p className="services-subtitle font-sans">
            Every offering is designed to solve a specific commercial objective—whether establishing market authority, automating operations, or selling online.
          </p>
        </div>

        {/* Large Numbered Offer Rows */}
        <div className="services-rows-container">
          {services.map((service, idx) => {
            const isOpen = activeRow === idx;

            return (
              <div
                key={service.id}
                className={`service-row-item ${isOpen ? 'is-expanded' : ''}`}
                onMouseEnter={() => setActiveRow(idx)}
                onClick={() => setActiveRow(isOpen ? null : idx)}
                data-cursor="OFFER"
              >
                {/* Row Header */}
                <div className="service-row-header">
                  <div className="service-row-left">
                    <span className="service-number font-mono">{service.id}</span>
                    <h3 className="service-name font-display">{service.title}</h3>
                  </div>

                  <div className="service-row-right">
                    <span className="service-tag-pill font-mono">{service.subtitle}</span>
                    <div className={`service-expand-icon ${isOpen ? 'is-rotated' : ''}`}>
                      <ArrowUpRight size={22} />
                    </div>
                  </div>
                </div>

                {/* Expanded Details Body */}
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      className="service-row-body"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="service-body-grid">
                        
                        {/* Description & Concrete Deliverables */}
                        <div className="service-desc-column">
                          <p className="service-full-description font-sans">
                            {service.description}
                          </p>

                          <div className="service-capabilities-list">
                            <span className="capabilities-label font-mono">WHAT YOU RECEIVE:</span>
                            <ul>
                              {service.capabilities.map((cap, cIdx) => (
                                <li key={cIdx} className="font-sans">
                                  <span className="cap-bullet font-mono">✓</span>
                                  <span>{cap}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <button
                            onClick={handleContactClick}
                            className="btn-secondary service-inquiry-btn font-mono"
                            data-cursor="INQUIRE"
                          >
                            <span>INQUIRE ABOUT THIS SERVICE</span>
                            <ArrowRight size={14} />
                          </button>
                        </div>

                        {/* Visual Preview */}
                        <div className="service-preview-column">
                          <div className="service-preview-frame">
                            <img
                              src={service.image}
                              alt={service.title}
                              className="service-preview-img"
                            />
                            <div className="service-preview-overlay">
                              <span className="preview-label font-mono">PRODUCTION PREVIEW</span>
                            </div>
                          </div>
                        </div>

                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
