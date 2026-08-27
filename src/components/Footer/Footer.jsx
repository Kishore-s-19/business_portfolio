import React from 'react';
import { ArrowUp } from 'lucide-react';
import siteConfig from '../../config/siteConfig';
import './Footer.css';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer-section">
      <div className="container-wide">
        
        {/* Main Footer Row */}
        <div className="footer-main-row">
          
          {/* Brand & Value Statement */}
          <div className="footer-brand-col">
            <div className="footer-brand-name font-display">
              {siteConfig.name}
            </div>
            <div className="footer-role-label font-mono">
              AI SOFTWARE DEVELOPER & DIGITAL PRODUCT BUILDER
            </div>
            <p className="footer-tagline font-sans">
              Designing and building modern websites, bespoke software, and practical AI systems for businesses ready to stand out.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="footer-links-col font-mono">
            <span className="footer-group-title">EXPLORE</span>
            <ul>
              <li><a href="#work">SELECTED WORK</a></li>
              <li><a href="#services">WHAT I BUILD</a></li>
              <li><a href="#ai-capabilities">AI CAPABILITIES</a></li>
              <li><a href="#about">ABOUT & TRUST</a></li>
              <li><a href="#process">CLIENT JOURNEY</a></li>
              <li><a href="#contact">START A PROJECT</a></li>
            </ul>
          </div>

          {/* Direct Channels */}
          <div className="footer-links-col font-mono">
            <span className="footer-group-title">CONNECT</span>
            <ul>
              <li><a href={`mailto:${siteConfig.email}`}>EMAIL DIRECTLY</a></li>
              <li><a href={siteConfig.linkedin} target="_blank" rel="noreferrer">LINKEDIN</a></li>
              <li><a href={siteConfig.whatsapp} target="_blank" rel="noreferrer">WHATSAPP</a></li>
              <li><a href={siteConfig.instagram} target="_blank" rel="noreferrer">INSTAGRAM</a></li>
              <li><a href={siteConfig.github} target="_blank" rel="noreferrer">GITHUB</a></li>
            </ul>
          </div>

          {/* Back to Top */}
          <div className="footer-top-col">
            <button
              onClick={scrollToTop}
              className="back-to-top-btn font-mono"
              data-cursor="TOP"
            >
              <span>BACK TO TOP</span>
              <ArrowUp size={16} />
            </button>
          </div>

        </div>

        {/* Bottom Copyright & Guarantee */}
        <div className="footer-bottom-row font-mono">
          <div className="copyright-text">
            © {siteConfig.statusYear} {siteConfig.name}. ALL RIGHTS RESERVED.
          </div>
          <div className="footer-personality-note">
            <span>DIRECT BUILDER ACCESS · ZERO AGENCY OVERHEAD</span>
          </div>
          <div className="footer-legal">
            <span>BUILT WITH CRAFTSMANSHIP & MEASURABLE LEVERAGE</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
