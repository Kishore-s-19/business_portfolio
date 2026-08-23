import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Search, Bot, Zap } from 'lucide-react';
import AILabDemo from './AILabDemo';
import './AISection.css';

export default function AISection() {
  const capabilities = [
    {
      icon: <FileText size={22} />,
      title: "Intelligent Document AI",
      desc: "Automatically extract, validate, and reconcile unstructured invoices, receipts, and contracts straight into your existing business databases with 99%+ accuracy."
    },
    {
      icon: <Search size={22} />,
      title: "Enterprise Knowledge Search",
      desc: "Empower your team to query millions of internal company records, PDFs, and customer conversations with sub-second verified answers and zero hallucinations."
    },
    {
      icon: <Zap size={22} />,
      title: "Automated Operations Pipelines",
      desc: "Replace hours of repetitive manual data entry and multi-app copying with resilient autonomous background workflows that run 24/7."
    },
    {
      icon: <Bot size={22} />,
      title: "Custom AI Decision Assistants",
      desc: "Bespoke AI tools connected safely to your company's proprietary data, helping your analysts and customers make faster, informed decisions."
    }
  ];

  return (
    <section id="ai-capabilities" className="ai-section section-padding">
      <div className="container-wide">
        
        {/* Section Header */}
        <div className="ai-section-header">
          <div className="ai-header-left">
            <span className="label-tag">[ 04 / AI CAPABILITIES ]</span>
            <h2 className="ai-section-title font-display">
              INTELLIGENCE, WHEN IT ACTUALLY HELPS.
            </h2>
          </div>
          <div className="ai-header-right">
            <p className="ai-lead-paragraph font-sans">
              Artificial intelligence should never be added for novelty. I engineer practical AI systems designed specifically to eliminate operational bottlenecks, reduce manual overhead, and unlock quantifiable business leverage.
            </p>
          </div>
        </div>

        {/* 4 Practical AI Business Capabilities */}
        <div className="ai-capabilities-grid">
          {capabilities.map((cap, idx) => (
            <div key={idx} className="ai-cap-card glass-panel">
              <div className="ai-cap-icon-box">
                {cap.icon}
              </div>
              <h3 className="ai-cap-title font-display">
                {cap.title}
              </h3>
              <p className="ai-cap-desc font-sans">
                {cap.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Interactive Problem-Resolution Simulator */}
        <div className="ai-interactive-showcase-wrap">
          <div className="showcase-label-row">
            <span className="showcase-tag font-mono">✦ LIVE SYSTEM SIMULATOR</span>
            <span className="showcase-note font-mono">SELECT A BUSINESS SCENARIO TO SEE THE AUTOMATION IN ACTION</span>
          </div>
          <AILabDemo />
        </div>

      </div>
    </section>
  );
}
