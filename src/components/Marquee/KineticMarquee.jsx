import React, { useEffect, useState } from 'react';
import './KineticMarquee.css';

export default function KineticMarquee() {
  const [scrollSpeed, setScrollSpeed] = useState(1);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let timeoutId;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const delta = Math.abs(currentScrollY - lastScrollY);
      lastScrollY = currentScrollY;

      const newSpeed = Math.min(1 + delta * 0.04, 2.5);
      setScrollSpeed(newSpeed);

      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        setScrollSpeed(1);
      }, 150);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timeoutId);
    };
  }, []);

  const marqueeItems = [
    "MODERN BUSINESS WEBSITES",
    "BESPOKE DIGITAL PRODUCTS",
    "INTELLIGENT AUTOMATION",
    "LUXURY COMMERCE EXPERIENCES",
    "PRACTICAL AI SYSTEMS",
    "HIGH-CONVERTING LANDING PAGES",
    "END-TO-END SOFTWARE ENGINEERING"
  ];

  return (
    <div className="kinetic-marquee-section">
      <div
        className="kinetic-marquee-track track-forward"
        style={{ animationDuration: `${38 / scrollSpeed}s` }}
      >
        <div className="marquee-content font-display">
          {marqueeItems.concat(marqueeItems).map((item, idx) => (
            <span key={idx} className="marquee-item">
              <span className="marquee-text">{item}</span>
              <span className="marquee-symbol font-mono">✦</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
