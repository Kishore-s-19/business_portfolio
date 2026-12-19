import React from 'react';
import { gsap } from 'gsap';
import { useLanguage } from '../../context/LanguageContext';
import './BriceScenario.css';

export default function BriceScenario() {
  const { lang, t } = useLanguage();

  const scrollacc2 = () => {
    gsap.to(window, {
      duration: 1,
      scrollTo: { y: '.sec3', offsetY: 0 },
      ease: 'power2.inOut',
    });
  };

  return (
    <section className="sec2" id="sec2">
      <div className="message">
        <div className="period m1">
          <img src="/img/LogoPeriod.webp" alt="Client logo" className="scenario-avatar" loading="lazy" decoding="async" />
          <h3>
            {lang === 'ta' ? (
              <>
                {t.scenario.m1Pre}
                <span>{t.scenario.m1Highlight2}</span>
                {t.scenario.m1Mid}
                <span>{t.scenario.m1Highlight1}</span>
                {t.scenario.m1End} <br />
                {t.scenario.m1Line2}
              </>
            ) : (
              <>
                {t.scenario.m1Pre}
                <span>{t.scenario.m1Highlight1}</span>
                {t.scenario.m1Mid}
                <span>{t.scenario.m1Highlight2}</span>
                {t.scenario.m1End} <br />
                {t.scenario.m1Line2}
              </>
            )}
          </h3>
        </div>

        <div className="moi m2">
          <h3>
            {t.scenario.m2Line1} <br />
            {t.scenario.m2Pre}
            <span>{t.scenario.m2Highlight1}</span>
            {t.scenario.m2Mid} <br />
            {lang === 'ta' ? (
              <>
                {t.scenario.m2Pre2}
                <span>{t.scenario.m2Highlight3}</span>
                {t.scenario.m2Mid2}
                <span>{t.scenario.m2Highlight2}</span>
                {t.scenario.m2End}
              </>
            ) : (
              <>
                {t.scenario.m2Pre2}
                <span>{t.scenario.m2Highlight2}</span>
                {t.scenario.m2Mid2}
                <span>{t.scenario.m2Highlight3}</span>
                {t.scenario.m2End}
              </>
            )}
          </h3>
          <img src="/img/profile.webp" alt="Kishore S avatar" className="scenario-avatar" loading="lazy" decoding="async" />
        </div>

        <div className="period m3">
          <img src="/img/LogoPeriod.webp" alt="Client logo" className="scenario-avatar" loading="lazy" decoding="async" />
          <h3>{t.scenario.m3}</h3>
        </div>
      </div>

      <div className="button">
        <a className="btnsec2" onClick={scrollacc2} role="button" tabIndex={0}>
          <p>{t.scenario.now}</p>
          <img src="/img/ardown.svg" alt={t.scenario.now} />
        </a>
      </div>
    </section>
  );
}
