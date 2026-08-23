import React from 'react';
import { ArrowRight, HelpCircle, Shield, RefreshCw, Moon, Check } from 'lucide-react';
import './PricingFAQ.css';

export default function PricingFAQ({ onOpenContact }) {
  const tiers = [
    {
      title: "Brand Flagship Website",
      for: "For businesses that need an undeniable digital presence.",
      estimate: "Starting from $2,800",
      includes: ["Custom Art Direction", "Sub-Second Speed", "Mobile Optimization", "CMS Handoff"]
    },
    {
      title: "Digital Product / SaaS",
      for: "For companies building bespoke customer portals or tools.",
      estimate: "Scope-based milestone pricing",
      includes: ["Full-Stack Architecture", "Secure Auth & APIs", "Database Design", "Scalable Cloud Setup"]
    },
    {
      title: "Headless E-Commerce",
      for: "For brands selling luxury or specialized products online.",
      estimate: "Starting from $3,800",
      includes: ["Custom Storefront", "Stripe Multi-Currency", "Product Customizer", "High-Converting Flow"]
    },
    {
      title: "Practical AI & Automation",
      for: "For teams eliminating repetitive manual data bottlenecks.",
      estimate: "Scope-based milestone pricing",
      includes: ["Document Extraction AI", "Semantic Search Engine", "Workflow Automation", "Zero Hallucinations"]
    }
  ];

  return (
    <section id="pricing-faq" className="pricing-faq-section section-padding">
      <div className="container-wide">
        
        {/* Section Header */}
        <div className="faq-header">
          <span className="label-tag">[ 06 / TRANSPARENCY & INVESTMENT ]</span>
          <span className="faq-meta font-mono">CLEAR EXPECTATIONS · NO HIDDEN FEES</span>
        </div>

        {/* 3 Core FAQ Cards */}
        <div className="faq-cards-grid">
          
          {/* Card 1: How much does it cost? */}
          <div className="faq-card glass-panel">
            <div className="faq-card-top">
              <span className="faq-card-num font-mono">01</span>
              <h3 className="faq-card-title font-display">How much does it cost?</h3>
            </div>
            
            <p className="faq-card-lead font-sans">
              Every project is tailored around your business requirements. Tell me what you need, and I will provide a transparent fixed-price estimate with clear delivery milestones.
            </p>

            <div className="faq-tiers-list font-mono">
              {tiers.map((tier, idx) => (
                <div key={idx} className="faq-tier-item">
                  <div className="tier-header">
                    <span className="tier-name font-sans">{tier.title}</span>
                    <span className="tier-price">{tier.estimate}</span>
                  </div>
                  <span className="tier-for font-sans">{tier.for}</span>
                </div>
              ))}
            </div>

            <button
              onClick={onOpenContact}
              className="btn-primary faq-cta-btn font-mono"
              data-cursor="ESTIMATE"
            >
              <span>REQUEST A CUSTOM QUOTE</span>
              <ArrowRight size={15} />
            </button>
          </div>

          {/* Card 2: And after? */}
          <div className="faq-card glass-panel">
            <div className="faq-card-top">
              <span className="faq-card-num font-mono">02</span>
              <h3 className="faq-card-title font-display">And after launch?</h3>
            </div>
            
            <p className="faq-card-lead font-sans">
              The relationship doesn't end at deployment. I provide complete training so your team can easily update content without touching code.
            </p>

            <ul className="faq-points-list font-sans">
              <li>
                <Check size={16} className="point-icon" />
                <span><strong>CMS Training Included:</strong> 1-on-1 walkthrough video and documentation showing how to manage text, images, and new posts.</span>
              </li>
              <li>
                <Check size={16} className="point-icon" />
                <span><strong>Post-Launch Warranty:</strong> 30 days of complimentary bug fixes and performance monitoring.</span>
              </li>
              <li>
                <Check size={16} className="point-icon" />
                <span><strong>Complete Code Ownership:</strong> You own 100% of your source code, assets, and hosting infrastructure.</span>
              </li>
            </ul>
          </div>

          {/* Card 3: Sleep tight */}
          <div className="faq-card glass-panel">
            <div className="faq-card-top">
              <span className="faq-card-num font-mono">03</span>
              <h3 className="faq-card-title font-display">Sleep tight maintenance.</h3>
            </div>
            
            <p className="faq-card-lead font-sans">
              Want complete peace of mind? You can leave continuous maintenance, security updates, feature additions, and performance optimizations to me.
            </p>

            <ul className="faq-points-list font-sans">
              <li>
                <Check size={16} className="point-icon" />
                <span><strong>Monthly Evolution Retainer:</strong> Continuous feature development and conversion tweaks as your business grows.</span>
              </li>
              <li>
                <Check size={16} className="point-icon" />
                <span><strong>24/7 Uptime & Security:</strong> Automated backups, SSL renewals, and edge infrastructure monitoring.</span>
              </li>
              <li>
                <Check size={16} className="point-icon" />
                <span><strong>Priority Builder Support:</strong> Direct WhatsApp & email access whenever you need quick changes.</span>
              </li>
            </ul>
          </div>

        </div>

      </div>
    </section>
  );
}
