import React from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../../context/LanguageContext';
import './BriceStrategyShowcase.css';

export default function BriceStrategyShowcase() {
  const { t } = useLanguage();

  const handleImgLoad = () => {
    ScrollTrigger.refresh();
  };

  return (
    <>
      <section className="sec3" id="sec3">
        <div className="zone1" />
        <div className="zone2" id="zone2">
          <div className="ens">
            <div className="anal yo">
              <h3>
                <img src="/img/idea.svg" alt="" className="sec3-icon" /> {t.strategy.analysisTitle}
              </h3>
              <p>{t.strategy.analysisText}</p>
            </div>
            <div className="difi yo">
              <h3>
                <img src="/img/pb.svg" alt="" className="sec3-icon" /> {t.strategy.problemTitle}
              </h3>
              <p>{t.strategy.problemText}</p>
            </div>
          </div>
        </div>
        <div className="zone3" id="zone3">
          <div className="solu" id="solu">
            <h3>{t.strategy.solutionTitle}</h3>
          </div>
        </div>
      </section>

      <section className="sec4" id="sec4">
        <div className="design">
          <div className="mac-sticky">
            <div className="mac-screen-clip">
              <img
                className="pe"
                id="pe1"
                src="/img/hershey-desktop-ref.webp"
                alt="Hershey Desktop Showcase"
                loading="lazy"
                decoding="async"
                onLoad={handleImgLoad}
              />
            </div>
            <img
              className="mac"
              src="/img/mac-tight.webp"
              alt="MacBook Frame"
              loading="lazy"
              decoding="async"
              onLoad={handleImgLoad}
            />
          </div>
        </div>

        <div className="arg">
          <div className="arg1" style={{ zIndex: 10 }}>
            <img src="/img/focus.svg" alt="" />
            <h5>{t.strategy.badge1Title}</h5>
            <p>{t.strategy.badge1Text}</p>
          </div>
          <div className="arg1">
            <img src="/img/star.svg" alt="" />
            <h5>{t.strategy.badge2Title}</h5>
            <p>{t.strategy.badge2Text}</p>
          </div>
        </div>

        <div className="mobile">
          <div className="mobile-phone-sticky">
            <div className="mobile-screen-clip">
              <img
                className="pem"
                id="pe2"
                src="/img/hershey-mobile-ref.webp"
                alt="Hershey Mobile Showcase"
                loading="lazy"
                decoding="async"
                onLoad={handleImgLoad}
              />
            </div>
            <img
              className="iphone"
              src="/img/iphone.webp"
              alt="iPhone Frame"
              loading="lazy"
              decoding="async"
              onLoad={handleImgLoad}
            />
          </div>
        </div>
      </section>

      <section className="sec4mobile" id="sec4mobile">
        <div className="arg">
          <div className="arg1" style={{ zIndex: 10 }}>
            <img src="/img/focus.svg" alt="" />
            <h5>{t.strategy.badge1Title}</h5>
            <p>{t.strategy.badge1Text}</p>
          </div>
          <div className="arg1">
            <img src="/img/star.svg" alt="" />
            <h5>{t.strategy.badge2Title}</h5>
            <p>{t.strategy.badge2Text}</p>
          </div>
        </div>

        <div className="design-mobile">
          <div className="mac-mobile-frame">
            <div className="mac-screen-clip">
              <img
                className="pe"
                id="pe1m"
                src="/img/hershey-desktop-ref.webp"
                alt="Hershey Desktop Showcase"
                loading="lazy"
                decoding="async"
                onLoad={handleImgLoad}
              />
            </div>
            <img
              className="mac"
              src="/img/mac-tight.webp"
              alt="MacBook Frame"
              loading="lazy"
              decoding="async"
              onLoad={handleImgLoad}
            />
          </div>
        </div>

        <div className="mobile-only-frame">
          <div className="mobile-phone-sticky">
            <div className="mobile-screen-clip">
              <img
                className="pem"
                id="pe2m"
                src="/img/hershey-mobile-ref.webp"
                alt="Hershey Mobile Showcase"
                loading="lazy"
                decoding="async"
                onLoad={handleImgLoad}
              />
            </div>
            <img
              className="iphone"
              src="/img/iphone.webp"
              alt="iPhone Frame"
              loading="lazy"
              decoding="async"
              onLoad={handleImgLoad}
            />
          </div>
        </div>
      </section>
    </>
  );
}
