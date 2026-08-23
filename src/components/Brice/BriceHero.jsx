import React from 'react';
import { scrollToScenario } from '../../animations/gsapEngine';
import './BriceHero.css';

export default function BriceHero({ onOpenContact }) {
  return (
    <section className="sec1" id="sec1">
      {/* Background Layer */}
      <div className="back">
        <div className="backbottom"><span /></div>
      </div>

      <div className="s1 s1content">
        {/* Soft Blue Gradient Frosted Square from reference */}
        <div className="orange" />

        {/* Hero Narrative with exact masked typing reveal */}
        <div className="texts1 anim-typewriter">
          {/* Line 01 */}
          <div className="line line1">
            <p>01</p>
            <div className="textcontain">
              <h2>Hello, I'm <span>Kishore</span>!</h2>
              <div className="hide" />
            </div>
          </div>

          {/* Line 02 */}
          <div className="line line2">
            <p>02</p>
            <div className="textcontain">
              <h2>
                I <span>design</span> <img src="/img/design.svg" alt="design" className="inline-hero-icon" /> and <span>develop</span> <img src="/img/laptop.svg" alt="laptop" className="inline-hero-icon" />
              </h2>
              <div className="hide" />
            </div>
          </div>

          {/* Line 03 */}
          <div className="line line3">
            <p>03</p>
            <div className="textcontain">
              <h2>websites.</h2>
              <div className="hide" />
            </div>
          </div>
        </div>

        {/* Subtitle */}
        <h4>I also design your brand image, logo...</h4>
      </div>

      {/* Learn More Scroll Action */}
      <a className="btnsec1" onClick={scrollToScenario} role="button" tabIndex={0}>
        <p>Learn more</p>
        <img src="/img/ardown.svg" alt="Learn more" />
      </a>
    </section>
  );
}
