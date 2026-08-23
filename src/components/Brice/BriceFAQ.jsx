import React from 'react';
import './BriceFAQ.css';

export default function BriceFAQ() {
  return (
    <section className="faq" id="faq">
      {/* FAQ 1 */}
      <div className="faq1 faq2">
        <div className="left">
          <img src="/img/devis.svg" alt="Quote" />
          <h4>How much <br /> does it cost?</h4>
        </div>
        <div className="hr" />
        <p>
          Tell me about your project; the investment depends on the scope and features needed. For example, expect between <strong>₹2,499 and ₹15,499</strong> for a bespoke business flagship website. For custom software, SaaS, or practical AI automation, pricing is milestone-based. I will provide a transparent, fixed-price quote.
        </p>
      </div>

      {/* FAQ 2 */}
      <div className="faq1 faq3">
        <div className="left">
          <img src="/img/settings.svg" alt="Settings" />
          <h4>And after?</h4>
        </div>
        <div className="hr" />
        <p>
          You can modify content effortlessly using the provided CMS software! 1-on-1 walkthrough training hours and video documentation are included to teach you how to modify copy, update media, and publish new content independently.
        </p>
      </div>

      {/* FAQ 3 */}
      <div className="faq1 faq5">
        <div className="left">
          <img src="/img/moon.svg" alt="Maintenance" />
          <h4>Sleep tight</h4>
        </div>
        <div className="hr" />
        <p>
          Want complete peace of mind? You can leave continuous maintenance, server monitoring, security updates, and new feature additions to me on a flexible monthly subscription.
        </p>
      </div>
    </section>
  );
}
