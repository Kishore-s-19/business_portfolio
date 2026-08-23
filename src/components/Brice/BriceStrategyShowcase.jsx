import React from 'react';
import './BriceStrategyShowcase.css';

export default function BriceStrategyShowcase() {
  return (
    <>
      {/* Section 3: Analysis & Problem */}
      <section className="sec3" id="sec3">
        <div className="zone2" id="zone2">
          <div className="ens">
            <div className="anal yo">
              <h3>
                <img src="/img/idea.svg" alt="Market Analysis" className="sec3-inline-icon" />
                Market analysis
              </h3>
              <p>
                Competitors mainly rely on generic templates, cluttered text, and cold messaging. Very few offer clean art direction, high-converting customer journeys, or practical AI automation.
              </p>
            </div>
            <div className="difi yo">
              <h3>
                <img src="/img/pb.svg" alt="Problem" className="sec3-inline-icon" />
                Problem
              </h3>
              <p>
                Decision-makers form an impression in under 5 seconds. If the digital presence looks outdated or confusing, premium clients assume the service is second-rate.
              </p>
            </div>
          </div>
        </div>
        <div className="zone3" id="zone3">
          <div className="solu" id="solu">
            <h3>Solution</h3>
          </div>
        </div>
      </section>

      {/* Section 4: EXACT reference structure — content first, sticky frame on top */}
      <section className="sec4" id="sec4">
        {/* Laptop: content image + sticky frame */}
        <div className="design">
          <img className="pe" id="pe1" src="/img/period-min.png" alt="Website Preview" />
          <img className="mac" src="/img/mac-min.png" alt="MacBook Frame" />
        </div>

        {/* Feature badges */}
        <div className="arg">
          <div className="arg1" style={{ zIndex: 10 }}>
            <img src="/img/focus.svg" alt="Highlight" />
            <h5>Highlight the product</h5>
            <p>Highlighting its immediate business utility captures qualified clients in under 3 seconds.</p>
          </div>
          <div className="arg1">
            <img src="/img/star.svg" alt="Quality" />
            <h5>Light and warm page</h5>
            <p>Bespoke typography, generous breathing room, and 60fps micro-animations that communicate luxury.</p>
          </div>
        </div>

        {/* Mobile: content image + sticky frame */}
        <div className="mobile">
          <img className="pem" id="pe2" src="/img/periodmobile.png" alt="Mobile Preview" />
          <img className="iphone" src="/img/iphone.png" alt="iPhone Frame" />
        </div>
      </section>
    </>
  );
}
