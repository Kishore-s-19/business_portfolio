import React from 'react';
import siteConfig from '../../config/siteConfig';
import './BriceAbout.css';

export default function BriceAbout() {
  return (
    <section className="sec6" id="sec6">
      <div>
        <div className="txt">
          <h1>{siteConfig.name.toUpperCase()}</h1>
          <h3>AI Software Developer & Digital Product Builder</h3>
          <h5>I design and develop websites that are both elegant, intuitive, and accessible.</h5>
          <br />
          <p>
            Driven by a deep passion for graphic design and web development, I specialize in harmonizing the logic of
            code with the aesthetics of design. This ensures effective intervention on all aspects of the project,
            without intermediaries.
          </p>
          <h5>I also build custom web platforms, e-commerce, and practical AI automation systems.</h5>
          <br />
          <p>
            From a simple idea, a unique brand identity and an exceptional website are created. Clients appreciate
            direct founder collaboration, rapid delivery, and measurable commercial results.
          </p>
          <br />
          <a href={siteConfig.linkedin} target="_blank" rel="noreferrer">
            Discover my journey (LinkedIn)
          </a>
        </div>

        <div className="comp">
          {/* Design Tech Stack */}
          <div className="cdes">
            <h4>.Graphic and UX/UI design</h4>
            <div className="citem">
              <img src="/img/item1.svg" alt="Design Tool 1" />
              <img src="/img/item2.svg" alt="Design Tool 2" />
              <img src="/img/item21.svg" alt="Design Tool 3" />
              <img src="/img/item22.svg" alt="Design Tool 4" />
            </div>
          </div>

          {/* Development Tech Stack */}
          <div className="cdev">
            <h4>.Web & AI development</h4>
            <div className="citem">
              <img src="/img/item3.svg" alt="Dev Tech 1" />
              <img src="/img/item4.svg" alt="Dev Tech 2" />
              <img src="/img/item5.svg" alt="Dev Tech 3" />
              <img src="/img/item6.svg" alt="Dev Tech 4" />
              <img src="/img/item7.svg" alt="Dev Tech 5" />
              <img src="/img/item8.svg" alt="Dev Tech 6" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="bottom">
        <div>
          © {siteConfig.statusYear} {siteConfig.name} | <a href="#privacy">Privacy Policy</a> | <a href="#legal">Legal Notice</a>
        </div>
      </div>
    </section>
  );
}
