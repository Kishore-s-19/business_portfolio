import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Copy, Check, Send } from 'lucide-react';
import confetti from 'canvas-confetti';
import siteConfig from '../../config/siteConfig';
import './Contact.css';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', message: '', projectType: 'Modern Business Website' });
  const [formSent, setFormSent] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(siteConfig.email);
    setCopied(true);
    
    confetti({
      particleCount: 35,
      spread: 50,
      origin: { y: 0.85 },
      colors: ['#ffffff', '#a1a1aa', '#10b981']
    });

    setTimeout(() => setCopied(false), 2500);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setFormSent(true);
    confetti({
      particleCount: 70,
      spread: 60,
      origin: { y: 0.7 },
      colors: ['#ffffff', '#10b981', '#e4e4e7']
    });
  };

  return (
    <section id="contact" className="contact-section section-padding">
      <div className="container-wide">
        
        {/* Section Header */}
        <div className="contact-header">
          <span className="label-tag status-active">[ 07 / START A PROJECT ]</span>
          <span className="contact-meta font-mono">ACCEPTING SELECT PROJECTS FOR 2026</span>
        </div>

        {/* Action-Oriented Final Invitation */}
        <div className="contact-hero-statement">
          <h2 className="contact-huge-title font-display">
            <span className="contact-line">HAVE SOMETHING</span>
            <span className="contact-line contact-line-highlight">WORTH BUILDING?</span>
          </h2>
        </div>

        {/* 2-Column Contact & Inquiry Grid */}
        <div className="contact-interaction-grid">
          
          {/* Left Column: Direct Inquiries */}
          <div className="contact-channels-col">
            <p className="contact-lead-text font-sans">
              Whether you need a modern business website that commands authority, a bespoke digital product, or practical AI automation—let’s talk through your goals.
            </p>

            {/* Direct Email Card */}
            <div className="email-copy-card glass-panel" onClick={handleCopyEmail} data-cursor="COPY">
              <div className="email-card-left">
                <span className="email-card-label font-mono">DIRECT INBOX</span>
                <span className="email-card-address font-display">{siteConfig.email}</span>
              </div>
              <button className="email-copy-badge font-mono" aria-label="Copy email address">
                {copied ? (
                  <>
                    <Check size={14} className="copied-icon" />
                    <span>COPIED TO CLIPBOARD</span>
                  </>
                ) : (
                  <>
                    <Copy size={14} />
                    <span>CLICK TO COPY</span>
                  </>
                )}
              </button>
            </div>

            {/* Direct Channels */}
            <div className="contact-socials-list font-mono">
              <a
                href={`mailto:${siteConfig.email}`}
                className="social-channel-item"
                data-cursor="EMAIL"
              >
                <span>EMAIL DIRECTLY</span>
                <ArrowUpRight size={16} />
              </a>

              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noreferrer"
                className="social-channel-item"
                data-cursor="LINKEDIN"
              >
                <span>LINKEDIN</span>
                <ArrowUpRight size={16} />
              </a>

              <a
                href={siteConfig.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="social-channel-item"
                data-cursor="WHATSAPP"
              >
                <span>WHATSAPP</span>
                <ArrowUpRight size={16} />
              </a>

              <a
                href={siteConfig.instagram}
                target="_blank"
                rel="noreferrer"
                className="social-channel-item"
                data-cursor="INSTAGRAM"
              >
                <span>INSTAGRAM</span>
                <ArrowUpRight size={16} />
              </a>

              <a
                href={siteConfig.github}
                target="_blank"
                rel="noreferrer"
                className="social-channel-item"
                data-cursor="GITHUB"
              >
                <span>GITHUB</span>
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>

          {/* Right Column: Project Inquiry Form */}
          <div className="contact-form-col glass-panel">
            <div className="form-heading-row">
              <h3 className="form-title font-display">TELL ME ABOUT YOUR PROJECT</h3>
              <span className="form-reply-time font-mono">⚡ 24HR RESPONSE TIME</span>
            </div>

            {formSent ? (
              <motion.div
                className="form-success-message font-sans"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <Check size={36} className="success-icon" />
                <h4 className="success-title font-display">INQUIRY RECEIVED</h4>
                <p className="success-desc">
                  Thank you for reaching out. I will review your requirements and reply directly within 24 hours.
                </p>
                <button
                  onClick={() => setFormSent(false)}
                  className="btn-secondary btn-reset font-mono"
                >
                  SEND ANOTHER INQUIRY
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleFormSubmit} className="contact-inquiry-form">
                
                <div className="form-group">
                  <label className="form-label font-mono">01 // YOUR NAME / COMPANY</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Sarah Jenkins, Founder"
                    className="form-input font-sans"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label font-mono">02 // YOUR EMAIL</label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. sarah@company.com"
                    className="form-input font-sans"
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label font-mono">03 // WHAT DO YOU WANT TO BUILD?</label>
                  <select
                    className="form-select font-sans"
                    value={formState.projectType}
                    onChange={(e) => setFormState({ ...formState, projectType: e.target.value })}
                  >
                    <option value="Modern Business Website">Modern Business Website</option>
                    <option value="Custom Digital Product / SaaS">Custom Digital Product / SaaS</option>
                    <option value="E-Commerce Experience">E-Commerce Experience</option>
                    <option value="Practical AI & Automation">Practical AI & Automation</option>
                    <option value="Full Rebrand & Digital Flagship">Full Rebrand & Digital Flagship</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label font-mono">04 // BRIEF PROJECT OVERVIEW</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Tell me about your business, the core problem to solve, and your target launch timeline..."
                    className="form-textarea font-sans"
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  />
                </div>

                <button
                  type="submit"
                  className="btn-primary form-submit-btn font-mono"
                  data-cursor="SUBMIT"
                >
                  <span>START A PROJECT</span>
                  <ArrowRight size={16} />
                </button>

              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
