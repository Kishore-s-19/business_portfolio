import React from 'react';
import { motion } from 'framer-motion';
import { Search, AlertCircle, CheckCircle2, Eye, Sparkles, Smartphone, Monitor } from 'lucide-react';
import './ProblemSolution.css';

export default function ProblemSolution() {
  return (
    <section id="problem-solution" className="problem-solution-section section-padding">
      <div className="container-wide">
        
        {/* Section Header */}
        <div className="ps-header">
          <span className="label-tag">[ 04 / STRATEGY IN PRACTICE ]</span>
          <span className="ps-tag font-mono">BUSINESS PROBLEM → EXECUTED SOLUTION</span>
        </div>

        {/* 2-Column Problem & Analysis Breakdown */}
        <div className="ps-analysis-grid">
          
          <div className="ps-card ps-market glass-panel">
            <div className="ps-card-header font-mono">
              <Search size={16} className="ps-icon" />
              <span>01 // MARKET ANALYSIS</span>
            </div>
            <h3 className="ps-card-title font-display">Competitors Look Generic</h3>
            <p className="ps-card-text font-sans">
              Most competing websites rely on cookie-cutter templates, crowded layouts, slow loading times, and jargon. They fail to build trust with high-value decision-makers.
            </p>
          </div>

          <div className="ps-card ps-problem glass-panel">
            <div className="ps-card-header font-mono">
              <AlertCircle size={16} className="ps-icon text-amber" />
              <span>02 // THE CORE BOTTLENECK</span>
            </div>
            <h3 className="ps-card-title font-display">Visitors Leave in 5 Seconds</h3>
            <p className="ps-card-text font-sans">
              When a website looks outdated or confusing, premium clients assume the service or product is also second-rate. The company loses lucrative deals before a conversation even begins.
            </p>
          </div>

        </div>

        {/* Solution Strategy Banner */}
        <div className="ps-solution-banner glass-panel">
          <div className="solution-banner-inner">
            <div className="solution-lead-col">
              <span className="label-tag status-active">03 // THE STRATEGIC SOLUTION</span>
              <h2 className="solution-heading font-display">
                AN UNFORGETTABLE DIGITAL FLAGSHIP.
              </h2>
              <p className="solution-desc font-sans">
                We craft an editorial web presence that establishes immediate market distinction, simplifies the buying journey, and integrates intelligent workflows behind the scenes.
              </p>
            </div>

            {/* Annotated Showcase Features */}
            <div className="solution-features-list font-sans">
              <div className="feature-item">
                <div className="feature-marker font-mono">✦</div>
                <div>
                  <h4 className="feature-title">Immediate Product Clarity</h4>
                  <p className="feature-text">Visitors understand what you do and why it matters in under 3 seconds.</p>
                </div>
              </div>

              <div className="feature-item">
                <div className="feature-marker font-mono">✦</div>
                <div>
                  <h4 className="feature-title">Sensory Interaction & Art Direction</h4>
                  <p className="feature-text">High-contrast typography, generous breathing room, and 60fps micro-animations.</p>
                </div>
              </div>

              <div className="feature-item">
                <div className="feature-marker font-mono">✦</div>
                <div>
                  <h4 className="feature-title">High-Converting Call to Action</h4>
                  <p className="feature-text">Frictionless inquiry funnels designed to convert qualified leads into signed clients.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Visual Showcase Container */}
          <div className="ps-mockup-showcase">
            <div className="mockup-frame mockup-desktop">
              <img
                src="/projects/project-02.jpg"
                alt="Nova Architects Flagship Design"
                className="mockup-img"
              />
              <div className="mockup-badge font-mono">
                <Monitor size={12} />
                <span>DESKTOP 60FPS EXPERIENCE</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
