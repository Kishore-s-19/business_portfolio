import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, ArrowDown, User, Bot, Sparkles } from 'lucide-react';
import siteConfig from '../../config/siteConfig';
import './ClientScenario.css';

export default function ClientScenario() {
  const handleScrollToSolution = () => {
    const el = document.getElementById('problem-solution');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="client-scenario" className="client-scenario-section section-padding">
      <div className="container-wide">
        
        {/* Section Header */}
        <div className="scenario-header">
          <span className="label-tag">[ 03 / DEMO CLIENT SCENARIO ]</span>
          <span className="scenario-disclaimer font-mono">* ILLUSTRATIVE PROJECT WALKTHROUGH</span>
        </div>

        <div className="scenario-title-group">
          <h2 className="scenario-title font-display">
            HOW A PROJECT ACTUALLY UNFOLDS.
          </h2>
          <p className="scenario-subtitle font-sans">
            Here is a realistic look at how we take your initial business requirements and turn them into a live, high-converting digital product.
          </p>
        </div>

        {/* Conversational Dialogue Flow */}
        <div className="dialogue-container">
          
          {/* Bubble 1: Client Question */}
          <motion.div
            className="dialogue-bubble bubble-client glass-panel"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="bubble-avatar avatar-client">
              <User size={18} />
            </div>
            <div className="bubble-body">
              <div className="bubble-author font-mono">CLIENT // FOUNDER</div>
              <p className="bubble-text font-sans">
                "Our company delivers exceptional services, but our current website is slow, outdated, and fails to build trust with high-value clients. Plus, our team is overwhelmed by repetitive manual data tasks."
              </p>
            </div>
          </motion.div>

          {/* Bubble 2: Developer Response */}
          <motion.div
            className="dialogue-bubble bubble-developer glass-panel"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="bubble-avatar avatar-developer">
              <span className="font-display">K</span>
            </div>
            <div className="bubble-body">
              <div className="bubble-author font-mono">{siteConfig.name} // DIGITAL PRODUCT BUILDER</div>
              <p className="bubble-text font-sans">
                "Understood. I will handle everything from start to finish: first, the brand strategy and high-contrast visual design that positions you at the top of your market. Once you approve, I'll engineer the full-stack web application, connect practical automation to streamline your operations, and launch it live!"
              </p>
            </div>
          </motion.div>

          {/* Bubble 3: Client Agreement */}
          <motion.div
            className="dialogue-bubble bubble-client glass-panel"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="bubble-avatar avatar-client">
              <User size={18} />
            </div>
            <div className="bubble-body">
              <div className="bubble-author font-mono">CLIENT // FOUNDER</div>
              <p className="bubble-text font-sans">
                "That's exactly what we need. When do we start?"
              </p>
            </div>
          </motion.div>

          {/* Action Trigger: Now! */}
          <div className="dialogue-action-row">
            <button
              onClick={handleScrollToSolution}
              className="btn-primary dialogue-now-btn font-mono"
              data-cursor="NOW"
            >
              <span>NOW! SEE THE STRATEGY</span>
              <ArrowDown size={16} />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
