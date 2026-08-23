import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Shield, Sparkles } from 'lucide-react';
import siteConfig from '../../config/siteConfig';
import TechStream from '../TechStream/TechStream';
import './About.css';

export default function About() {
  const trustSignals = [
    {
      title: "Direct Founder-to-Builder Collaboration",
      detail: "You communicate directly with the engineer designing and building your product. No middle managers or communication lag."
    },
    {
      title: "Design Taste Meets Engineering Rigor",
      detail: "Visual distinction and rock-solid code quality are not mutually exclusive. I hold both to the highest standard."
    },
    {
      title: "Business-First Strategic Thinking",
      detail: "Every feature, animation, and system architecture is chosen because it serves your business goals—never for tech vanity."
    }
  ];

  return (
    <section id="about" className="about-section section-padding">
      <div className="container-wide">
        
        {/* Section Header */}
        <div className="about-section-header">
          <span className="label-tag">[ 05 / ABOUT & TRUST ]</span>
          <span className="about-meta font-mono">INDEPENDENT STUDIO PHILOSOPHY</span>
        </div>

        {/* Headline */}
        <div className="about-statement-box">
          <h2 className="about-statement-title font-display">
            TURNING COMPLEX IDEAS INTO SIMPLE, HIGH-VALUE DIGITAL EXPERIENCES.
          </h2>
        </div>

        {/* 2-Column Grid */}
        <div className="about-narrative-grid">
          
          {/* Narrative Column */}
          <div className="about-narrative-col">
            {siteConfig.aboutBio.map((paragraph, idx) => (
              <p key={idx} className="about-bio-para font-sans">
                {paragraph}
              </p>
            ))}

            <div className="about-stats-row font-mono">
              <div className="stat-card">
                <span className="stat-number font-display">100%</span>
                <span className="stat-label">DIRECT BUILDER ACCESS</span>
              </div>
              <div className="stat-card">
                <span className="stat-number font-display">ZERO</span>
                <span className="stat-label">AGENCY OVERHEAD</span>
              </div>
            </div>
          </div>

          {/* Why Clients Choose an Independent Builder */}
          <div className="about-principles-col">
            <div className="principles-card glass-panel">
              <h3 className="principles-heading font-display">
                WHY WORK WITH ME
              </h3>
              
              <ul className="principles-list">
                {trustSignals.map((item, idx) => (
                  <li key={idx}>
                    <span className="principle-num font-mono">0{idx + 1}</span>
                    <div>
                      <h4 className="principle-name font-sans">{item.title}</h4>
                      <p className="principle-detail font-sans">{item.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Live Availability Status */}
            <div className="about-status-card">
              <div className="status-indicator-dot" />
              <div className="status-card-content font-mono">
                <span className="status-card-title">STATUS: {siteConfig.availability}</span>
                <span className="status-card-sub">CURRENTLY ACCEPTING Q1/Q2 DIGITAL PRODUCTS & BESPOKE WEBSITES</span>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* Subtle Horizontal Tech Stream */}
      <div className="about-tech-stream-wrap">
        <TechStream />
      </div>
    </section>
  );
}
