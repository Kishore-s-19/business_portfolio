import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, CheckCircle2, Sparkles, Shield, ArrowRight } from 'lucide-react';
import siteConfig from '../../config/siteConfig';
import HeroCanvas from './HeroCanvas';
import './Hero.css';

export default function Hero() {
  const lineVariants = {
    hidden: { y: '100%', opacity: 0 },
    visible: (custom) => ({
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.9,
        ease: [0.16, 1, 0.3, 1],
        delay: 0.1 + custom * 0.1
      }
    })
  };

  const handleScrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="hero-section">
      {/* Background Interactive Ambient Constellation Canvas */}
      <HeroCanvas />
      
      {/* Ambient Grid Pattern */}
      <div className="bg-grid-ambient" />

      {/* Floating Ambient Glow */}
      <div className="hero-ambient-glow" />

      <div className="hero-container container-wide">
        
        {/* Top Credibility Row */}
        <motion.div
          className="hero-top-meta"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="hero-badge-pill">
            <span className="hero-badge-dot" />
            <span className="font-mono">{siteConfig.availability}</span>
          </div>

          <div className="hero-credibility-line font-mono">
            <span>AI SOFTWARE DEVELOPER · DIGITAL PRODUCT BUILDER</span>
          </div>
        </motion.div>

        {/* Value-First Large Display Headline */}
        <div className="hero-headline-wrap">
          <h1 className="hero-title font-display">
            <span className="hero-line-mask">
              <motion.span
                className="hero-line-inner"
                custom={0}
                initial="hidden"
                animate="visible"
                variants={lineVariants}
              >
                {siteConfig.heroHeading.line1}
              </motion.span>
            </span>

            <span className="hero-line-mask">
              <motion.span
                className="hero-line-inner hero-line-accent"
                custom={1}
                initial="hidden"
                animate="visible"
                variants={lineVariants}
              >
                {siteConfig.heroHeading.line2}
              </motion.span>
            </span>

            <span className="hero-line-mask">
              <motion.span
                className="hero-line-inner hero-line-dimmed"
                custom={2}
                initial="hidden"
                animate="visible"
                variants={lineVariants}
              >
                {siteConfig.heroHeading.line3}
              </motion.span>
            </span>
          </h1>
        </div>

        {/* Hero Bottom Row: Supporting Outcome Copy + Action CTAs */}
        <motion.div
          className="hero-bottom-grid"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Supporting Copy */}
          <div className="hero-desc-box">
            <p className="hero-desc-text font-sans">
              {siteConfig.heroSubtitle}
            </p>
            
            <div className="hero-trust-indicators font-mono">
              <span className="trust-item">✓ DIRECT BUILDER COLLABORATION</span>
              <span className="trust-item">✓ ZERO AGENCY OVERHEAD</span>
              <span className="trust-item">✓ PRODUCTION-READY SPEED</span>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="hero-actions-wrap">
            <button
              onClick={() => handleScrollTo('contact')}
              className="btn-primary hero-btn font-mono"
              data-cursor="START"
            >
              <span>START A PROJECT</span>
              <ArrowRight size={16} />
            </button>

            <button
              onClick={() => handleScrollTo('work')}
              className="btn-secondary hero-btn font-mono"
              data-cursor="WORK"
            >
              <span>EXPLORE SELECTED WORK</span>
              <ArrowDown size={16} />
            </button>
          </div>

          {/* Scroll Down Indicator */}
          <div
            className="hero-scroll-indicator font-mono"
            onClick={() => handleScrollTo('work')}
            data-cursor="SCROLL"
          >
            <span className="scroll-stem-line" />
            <span className="scroll-label">SCROLL</span>
          </div>

        </motion.div>

      </div>
    </section>
  );
}
