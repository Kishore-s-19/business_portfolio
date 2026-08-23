import React from 'react';
import { gsap } from 'gsap';
import './BriceScenario.css';

export default function BriceScenario() {
  const scrollacc2 = () => {
    gsap.to(window, {
      duration: 1,
      scrollTo: { y: ".sec3", offsetY: 0 },
      ease: "power2.inOut"
    });
  };

  return (
    <section className="sec2" id="sec2">
      <div className="message">
        {/* Client message bubble */}
        <div className="period m1">
          <img src="/img/LogoPeriod.png" alt="Client logo" className="scenario-avatar" />
          <h3>
            I need a <span>website</span> for my <span>company</span>, PERIOD. <br />
            We specialize in marketing eco-friendly and gender-neutral feminine hygiene products.
          </h3>
        </div>

        {/* Builder message bubble */}
        <div className="moi m2">
          <h3>
            Alright, great! <br />
            I'll handle everything, first the <span>design</span> that I'll share with you. Once validated, <br />
            I'll <span>develop</span> your <span>website</span> and put it online!
          </h3>
          <img src="/img/profile.png" alt="Builder avatar" className="scenario-avatar" />
        </div>

        {/* Client response */}
        <div className="period m3">
          <img src="/img/LogoPeriod.png" alt="Client logo" className="scenario-avatar" />
          <h3>Perfect, when do we start :)?</h3>
        </div>
      </div>

      {/* Button Action */}
      <div className="button">
        <a className="btnsec2" onClick={scrollacc2} role="button" tabIndex={0}>
          <p>Now!</p>
          <img src="/img/ardown.svg" alt="Scroll down" />
        </a>
      </div>
    </section>
  );
}
