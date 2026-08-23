import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import './FloatingContactTrigger.css';

export default function FloatingContactTrigger({ onOpenContact }) {
  return (
    <div className="floating-contact-wrapper">
      <button
        onClick={onOpenContact}
        className="floating-contact-btn font-mono"
        data-cursor="TALK"
        aria-label="Work with me"
      >
        <span className="floating-btn-text">
          WORK<br />WITH ME
        </span>
        <div className="floating-btn-arrow-box">
          <ArrowUpRight size={16} />
        </div>
      </button>
    </div>
  );
}
