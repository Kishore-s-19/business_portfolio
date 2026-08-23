import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Globe2, Layers, Cpu, CheckCircle } from 'lucide-react';
import './EditorialIntro.css';

export default function EditorialIntro() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 85%", "end 45%"]
  });

  const statementText = "A weak digital presence makes a great business look ordinary. I build modern websites, digital products, and intelligent software that make ambitious companies unforgettable.";
  const words = statementText.split(" ");

  return (
    <section ref={containerRef} className="editorial-intro-section section-padding">
      <div className="container-wide">
        
        {/* Section Header */}
        <div className="intro-header">
          <span className="label-tag">[ 01 / THE VALUE ]</span>
          <span className="intro-badge font-mono">BUSINESS-FOCUSED EXECUTION</span>
        </div>

        {/* Scroll-Illuminated Editorial Statement */}
        <div className="intro-statement-wrap">
          <p className="intro-statement font-display">
            {words.map((word, i) => {
              const start = i / words.length;
              const end = start + (1 / words.length) * 1.4;
              // eslint-disable-next-line react-hooks/rules-of-hooks
              const opacity = useTransform(scrollYProgress, [start, Math.min(end, 1)], [0.2, 1]);
              // eslint-disable-next-line react-hooks/rules-of-hooks
              const color = useTransform(scrollYProgress, [start, Math.min(end, 1)], ["#52525b", "#ffffff"]);

              return (
                <motion.span
                  key={i}
                  style={{ opacity, color }}
                  className="intro-word"
                >
                  {word}{" "}
                </motion.span>
              );
            })}
          </p>
        </div>

        {/* 3 Core Value Pillars */}
        <div className="intro-pillars-grid">
          
          <div className="intro-pillar-card glass-panel">
            <div className="pillar-index font-mono">01 // DISTINCTION</div>
            <h3 className="pillar-title font-display">Instant Credibility</h3>
            <p className="pillar-desc font-sans">
              Your website is often the first impression a high-value client has of your business. I create tailored, unforgettable flagships that build instant authority.
            </p>
          </div>

          <div className="intro-pillar-card glass-panel">
            <div className="pillar-index font-mono">02 // UTILITY</div>
            <h3 className="pillar-title font-display">Bespoke Software</h3>
            <p className="pillar-desc font-sans">
              Off-the-shelf templates limit how fast you can grow. I build custom digital products and SaaS web apps tailored specifically around how your business operates.
            </p>
          </div>

          <div className="intro-pillar-card glass-panel">
            <div className="pillar-index font-mono">03 // INTELLIGENCE</div>
            <h3 className="pillar-title font-display">Practical Leverage</h3>
            <p className="pillar-desc font-sans">
              AI shouldn't be a buzzword. I engineer practical automation, document processing, and smart search systems that save your team hundreds of manual hours.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
