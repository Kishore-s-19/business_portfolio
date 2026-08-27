import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import siteConfig from '../../config/siteConfig';
import './Navbar.css';

export default function Navbar({ onOpenContact }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero-story');
  const location = useLocation();
  const navigate = useNavigate();

  // Sticky navbar & section observer
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      if (location.pathname === '/') {
        const sections = ['hero', 'work', 'services', 'ai-capabilities', 'about', 'process', 'contact'];
        const scrollPosition = window.scrollY + 220;

        for (const sectionId of sections) {
          const el = document.getElementById(sectionId);
          if (el) {
            const top = el.offsetTop;
            const height = el.offsetHeight;
            if (scrollPosition >= top && scrollPosition < top + height) {
              setActiveSection(sectionId);
              break;
            }
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  const navLinks = [
    { label: 'SELECTED WORK', href: '#work', id: 'work' },
    { label: 'WHAT I BUILD', href: '#services', id: 'services' },
    { label: 'AI CAPABILITIES', href: '#ai-capabilities', id: 'ai-capabilities' },
    { label: 'ABOUT', href: '#about', id: 'about' },
    { label: 'PROCESS', href: '#process', id: 'process' }
  ];

  const handleNavClick = (e, href, id) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    if (location.pathname !== '/') {
      navigate('/' + href);
    } else {
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleContactClick = (e) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (onOpenContact) {
      onOpenContact();
    } else if (location.pathname !== '/') {
      navigate('/#contact');
    } else {
      const contactSection = document.getElementById('contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <>
      <header className={`navbar-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="navbar-container container-wide">
          
          {/* Brand Identity */}
          <Link to="/" className="navbar-brand" data-cursor="STUDIO">
            <span className="brand-monogram font-display">K</span>
            <div className="brand-text">
              <span className="brand-name font-display">{siteConfig.name}</span>
              <span className="brand-role font-mono">DIGITAL PRODUCT STUDIO</span>
            </div>
          </Link>

          {/* Center Navigation Pill */}
          <nav className="navbar-pill-nav">
            <ul className="navbar-pill-list">
              {navLinks.map((link) => (
                <li key={link.id} className="navbar-pill-item">
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href, link.id)}
                    className={`navbar-pill-link font-mono ${
                      activeSection === link.id ? 'is-active' : ''
                    }`}
                    data-cursor="EXPLORE"
                  >
                    {link.label}
                    {activeSection === link.id && (
                      <motion.div
                        layoutId="activePillDot"
                        className="active-pill-indicator"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      />
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Right Action: Start a Project */}
          <div className="navbar-actions">
            <div className="navbar-status-badge font-mono hide-tablet">
              <span className="status-dot-pulse" />
              <span className="status-text">{siteConfig.availability}</span>
            </div>

            <button
              onClick={handleContactClick}
              className="navbar-cta-btn font-mono"
              data-cursor="START"
            >
              <span>START A PROJECT</span>
              <ArrowUpRight className="cta-arrow" size={14} />
            </button>

            {/* Mobile Hamburger */}
            <button
              className="navbar-mobile-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>

        </div>
      </header>

      {/* Full-Screen Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="mobile-menu-overlay"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="mobile-menu-content">
              <div className="mobile-menu-header">
                <span className="label-tag status-active">
                  {siteConfig.availability}
                </span>
              </div>

              <ul className="mobile-menu-links">
                {navLinks.map((link, idx) => (
                  <motion.li
                    key={link.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 * idx, duration: 0.3 }}
                  >
                    <a
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href, link.id)}
                      className="mobile-menu-link font-display"
                    >
                      <span className="mobile-link-index font-mono">0{idx + 1}</span>
                      <span className="mobile-link-text">{link.label}</span>
                      <ArrowUpRight className="mobile-link-arrow" size={24} />
                    </a>
                  </motion.li>
                ))}
              </ul>

              <div className="mobile-menu-footer">
                <button
                  onClick={handleContactClick}
                  className="btn-primary mobile-cta-button font-mono"
                >
                  START A PROJECT
                  <ArrowUpRight size={18} />
                </button>

                <div className="mobile-menu-socials font-mono">
                  <a href={siteConfig.github} target="_blank" rel="noreferrer">GITHUB</a>
                  <a href={siteConfig.linkedin} target="_blank" rel="noreferrer">LINKEDIN</a>
                  <a href={siteConfig.instagram} target="_blank" rel="noreferrer">INSTAGRAM</a>
                  <a href={`mailto:${siteConfig.email}`}>EMAIL DIRECTLY</a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
