import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Sparkles, ArrowDown } from 'lucide-react';
import './ProcessStory.css';

const storySteps = [
  {
    num: "01",
    lead: "First, we clarify the",
    keyword: "idea & objective",
    desc: "We deconstruct what your business actually does, who your ideal customers are, and the exact commercial result we need to achieve."
  },
  {
    num: "02",
    lead: "Then an analysis and a",
    keyword: "strategic direction",
    desc: "We analyze why competitors look generic and identify the exact positioning that makes your company feel undeniable and premium."
  },
  {
    num: "03",
    lead: "Craft takes place for the",
    keyword: "visual & sensory design",
    desc: "I shape the high-contrast art direction, responsive grids, and intuitive user journey that capture attention immediately."
  },
  {
    num: "04",
    lead: "Finally, I engineer the",
    keyword: "code & deploy live",
    desc: "I build the full-stack codebase, integrate AI automation or e-commerce pipelines, optimize for sub-second speed, and launch your asset."
  },
  {
    num: "05",
    lead: "You must be wondering...",
    keyword: "how this works in practice?",
    desc: "Let's look at an actual client conversation scenario to see how we take a project from concept to finished product."
  }
];

export default function ProcessStory() {
  const containerRef = useRef(null);

  const handleScrollToScenario = () => {
    const el = document.getElementById('client-scenario');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="process-story" ref={containerRef} className="process-story-section section-padding">
      <div className="container-wide">
        
        {/* Section Header */}
        <div className="process-story-header">
          <span className="label-tag">[ 02 / THE METHODOLOGY ]</span>
          <span className="story-step-badge font-mono">5-PHASE ITERATIVE RIGOR</span>
        </div>

        {/* Sequential Storytelling Chapter Lines */}
        <div className="process-story-track">
          {storySteps.map((step, idx) => (
            <motion.div
              key={step.num}
              className="process-story-card glass-panel"
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="story-card-top">
                <span className="story-card-num font-mono">{step.num}</span>
                <div className="story-card-headings">
                  <span className="story-card-lead font-display">{step.lead}</span>
                  <h3 className="story-card-keyword font-display">
                    {step.keyword}
                  </h3>
                </div>
              </div>

              <div className="story-card-bottom">
                <p className="story-card-desc font-sans">
                  {step.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Transition prompt to Client Conversation */}
        <div className="process-story-footer">
          <button
            onClick={handleScrollToScenario}
            className="btn-secondary font-mono"
            data-cursor="SCENARIO"
          >
            <span>EXPLORE CLIENT CONVERSATION SCENARIO</span>
            <ArrowDown size={15} />
          </button>
        </div>

      </div>
    </section>
  );
}
