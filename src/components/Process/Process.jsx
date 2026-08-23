import React from 'react';
import { motion } from 'framer-motion';
import { Compass, Palette, Code2, Gauge, Rocket, Check } from 'lucide-react';
import './Process.css';

export default function Process() {
  const steps = [
    {
      number: "01",
      name: "UNDERSTAND",
      title: "Discovery & Strategy",
      icon: <Compass size={20} />,
      desc: "We align on your commercial objectives, target audience, and core bottlenecks. We determine the exact feature scope and technical architecture required to win.",
      deliverables: ["Product Strategy Blueprint", "Scope & Timeline Roadmap", "Technical Architecture Plan"]
    },
    {
      number: "02",
      name: "DESIGN",
      title: "Art Direction & Sensory UI",
      icon: <Palette size={20} />,
      desc: "I design an unforgettable visual identity and intuitive user flows. Every layout, typography scale, and interaction is crafted to communicate luxury and authority.",
      deliverables: ["High-Fidelity Design System", "Interactive Prototype", "Responsive Mobile Layouts"]
    },
    {
      number: "03",
      name: "BUILD",
      title: "Full-Stack Development & AI",
      icon: <Code2 size={20} />,
      desc: "I engineer the product from the ground up using modern, maintainable codebases. All databases, APIs, AI integrations, and interfaces are built to perform.",
      deliverables: ["Production-Ready Application", "Integrated AI & API Services", "Sub-Second Edge Infrastructure"]
    },
    {
      number: "04",
      name: "REFINE",
      title: "Speed, Conversion & Audit",
      icon: <Gauge size={20} />,
      desc: "We rigorously test mobile responsiveness, micro-interactions, and conversion paths. I optimize assets for sub-second TTFB and maximum performance.",
      deliverables: ["Lighthouse 95+ Audit", "Cross-Device Verification", "Security & Reliability Checks"]
    },
    {
      number: "05",
      name: "LAUNCH",
      title: "Deployment & Growth",
      icon: <Rocket size={20} />,
      desc: "We launch your new digital asset to the world. I provide complete handoff training, technical documentation, and ongoing support to ensure long-term success.",
      deliverables: ["Live Production Deployment", "Founder Handoff & Training", "Post-Launch Support"]
    }
  ];

  return (
    <section id="process" className="process-section section-padding">
      <div className="container-wide">
        
        {/* Section Header */}
        <div className="process-section-header">
          <div className="process-header-left">
            <span className="label-tag">[ 06 / CLIENT JOURNEY ]</span>
            <h2 className="process-title font-display">
              HOW WE GO FROM CONCEPT TO LAUNCH.
            </h2>
          </div>
          <div className="process-header-right font-mono">
            <span className="process-guarantee">TRANSPARENT · PREDICTABLE · FAST</span>
          </div>
        </div>

        {/* 5-Step Process Timeline */}
        <div className="process-steps-list">
          {steps.map((step, idx) => (
            <motion.div
              key={step.number}
              className="process-step-row"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Step Marker */}
              <div className="process-step-marker">
                <span className="step-num font-mono">{step.number}</span>
                <div className="step-stem-line" />
              </div>

              {/* Step Card Content */}
              <div className="process-step-content glass-panel">
                <div className="process-step-top">
                  <div className="process-step-badge font-mono">
                    <span className="step-icon-wrap">{step.icon}</span>
                    <span>PHASE // {step.name}</span>
                  </div>
                  <h3 className="process-step-heading font-display">
                    {step.title}
                  </h3>
                </div>

                <p className="process-step-desc font-sans">
                  {step.desc}
                </p>

                <div className="process-deliverables-wrap">
                  <span className="deliverables-heading font-mono">WHAT YOU RECEIVE:</span>
                  <div className="deliverables-chips font-mono">
                    {step.deliverables.map((item, dIdx) => (
                      <span key={dIdx} className="deliverable-tag font-sans">
                        <Check size={12} className="tag-check" />
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
