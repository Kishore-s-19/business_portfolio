import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, Send, Check, Copy, MessageSquare, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import siteConfig from '../../config/siteConfig';
import './ContactDrawer.css';

export default function ContactDrawer({ isOpen, onClose }) {
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', message: '', projectType: 'Modern Business Website' });
  const [formSent, setFormSent] = useState(false);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(siteConfig.email);
    setCopied(true);
    confetti({
      particleCount: 40,
      spread: 50,
      origin: { y: 0.85 },
      colors: ['#ffffff', '#10b981', '#a1a1aa']
    });
    setTimeout(() => setCopied(false), 2500);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setFormSent(true);
    confetti({
      particleCount: 70,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#ffffff', '#10b981', '#e4e4e7']
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Slide-In Drawer Panel */}
          <motion.div
            className="drawer-panel"
            initial={{ x: '100%' }}
            animate={{ x: '0%' }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="drawer-inner">
              
              {/* Return Button */}
              <div className="drawer-topbar">
                <button onClick={onClose} className="drawer-return-btn font-mono" data-cursor="BACK">
                  <ArrowLeft size={16} />
                  <span>RETURN</span>
                </button>

                <span className="drawer-status-chip font-mono">
                  <span className="chip-dot" />
                  <span>24HR RESPONSE</span>
                </span>
              </div>

              {/* Direct Info */}
              <div className="drawer-heading-group">
                <h2 className="drawer-title font-display">LET'S BUILD SOMETHING.</h2>
                <p className="drawer-sub font-sans">
                  Tell me what you're creating. I'll review your goals and provide a clear roadmap and timeline.
                </p>
                
                {/* Direct Email Card */}
                <div className="drawer-email-pill" onClick={handleCopyEmail} data-cursor="COPY">
                  <span className="font-mono">{siteConfig.email}</span>
                  <button className="copy-badge font-mono">
                    {copied ? 'COPIED ✓' : 'COPY'}
                  </button>
                </div>
              </div>

              {/* Form */}
              {formSent ? (
                <div className="drawer-success font-sans">
                  <div className="success-icon-wrap">
                    <Check size={28} />
                  </div>
                  <h3 className="font-display">INQUIRY RECEIVED</h3>
                  <p>Thank you for reaching out. I'll review your project details and get back to you within 24 hours.</p>
                  <button
                    onClick={() => setFormSent(false)}
                    className="btn-secondary font-mono"
                  >
                    SEND ANOTHER MESSAGE
                  </button>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="drawer-form">
                  <div className="form-field">
                    <label className="font-mono">01 // YOUR FULL NAME / COMPANY</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Alex Miller, Founder"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className="font-sans"
                    />
                  </div>

                  <div className="form-field">
                    <label className="font-mono">02 // YOUR EMAIL</label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. alex@company.com"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      className="font-sans"
                    />
                  </div>

                  <div className="form-field">
                    <label className="font-mono">03 // PROJECT TYPE</label>
                    <select
                      value={formState.projectType}
                      onChange={(e) => setFormState({ ...formState, projectType: e.target.value })}
                      className="font-sans"
                    >
                      <option value="Modern Business Website">Modern Business Website</option>
                      <option value="Custom Digital Product / SaaS">Custom Digital Product / SaaS</option>
                      <option value="E-Commerce Experience">E-Commerce Experience</option>
                      <option value="Practical AI & Automation">Practical AI & Automation</option>
                      <option value="Full Rebrand & Digital Flagship">Full Rebrand & Digital Flagship</option>
                    </select>
                  </div>

                  <div className="form-field">
                    <label className="font-mono">04 // TELL ME ABOUT YOUR PROJECT</label>
                    <textarea
                      rows={4}
                      required
                      placeholder="What is your business goal, core bottleneck, or target launch timeline?"
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      className="font-sans"
                    />
                  </div>

                  <button type="submit" className="btn-primary drawer-submit-btn font-mono" data-cursor="SEND">
                    <span>SEND INQUIRY</span>
                    <Send size={15} />
                  </button>
                </form>
              )}

              {/* Social Channels */}
              <div className="drawer-footer-socials font-mono">
                <a href={siteConfig.linkedin} target="_blank" rel="noreferrer">LINKEDIN <ArrowUpRight size={12} /></a>
                <a href={siteConfig.whatsapp} target="_blank" rel="noreferrer">WHATSAPP <ArrowUpRight size={12} /></a>
                <a href={siteConfig.instagram} target="_blank" rel="noreferrer">INSTAGRAM <ArrowUpRight size={12} /></a>
                <a href={siteConfig.github} target="_blank" rel="noreferrer">GITHUB <ArrowUpRight size={12} /></a>
              </div>

            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
