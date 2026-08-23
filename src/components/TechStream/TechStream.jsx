import React from 'react';
import './TechStream.css';

export default function TechStream() {
  const stackItems = [
    "AI SOFTWARE DEVELOPMENT",
    "MODERN BUSINESS WEBSITES",
    "CUSTOM SAAS & DIGITAL PRODUCTS",
    "AUTOMATED DOCUMENT PROCESSING",
    "HEADLESS E-COMMERCE",
    "REACT & MODERN JAVASCRIPT",
    "PYTHON & FASTAPI",
    "VECTOR SEARCH & INTELLIGENCE",
    "SUB-SECOND EDGE INFRASTRUCTURE"
  ];

  return (
    <div className="tech-stream-container">
      <div className="tech-stream-label font-mono">
        <span>CORE CAPABILITIES & ENGINEERING FOUNDATIONS</span>
      </div>

      <div className="tech-stream-track font-display">
        <div className="stream-content">
          {stackItems.concat(stackItems).map((tech, idx) => (
            <span key={idx} className="tech-stream-item">
              <span className="tech-name">{tech}</span>
              <span className="tech-dot font-mono">/</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
