import React, { useRef } from 'react';
import { scrollToScenario } from '../../animations/gsapEngine';
import { useLanguage } from '../../context/LanguageContext';
import './BriceHero.css';

export default function BriceHero({ onOpenContact }) {
  const itemRefs = useRef([]);
  const { lang, t } = useLanguage();

  const setItemRef = (idx) => (el) => {
    itemRefs.current[idx] = el;
  };

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const offsetX = e.clientX - rect.left;
    const [el1, el2, el3, el4, el5, el6, el7, el8] = itemRefs.current;
    if (el1) el1.style.marginLeft = `${-offsetX / 60.5}px`;
    if (el2) el2.style.marginTop = `${offsetX / 60.2}px`;
    if (el3) el3.style.marginTop = `${offsetX / 60.7}px`;
    if (el4) el4.style.marginTop = `${-offsetX / 64.3}px`;
    if (el5) el5.style.marginLeft = `${-offsetX / 67.6}px`;
    if (el6) el6.style.marginLeft = `${offsetX / 65.4}px`;
    if (el7) el7.style.marginLeft = `${-offsetX / 60}px`;
    if (el8) el8.style.marginLeft = `${offsetX / 60.7}px`;
  };

  return (
    <section className={`sec1 ${lang === 'ta' ? 'lang-ta' : ''}`} id="sec1" onMouseMove={handleMouseMove}>
      <div className="back" />

      <img ref={setItemRef(0)} className="it item1" src="/img/item1.svg" alt="" />
      <img ref={setItemRef(1)} className="it item2" src="/img/item2.svg" alt="" />
      <img ref={setItemRef(2)} className="it item3" src="/img/item3.svg" alt="" />
      <img ref={setItemRef(3)} className="it item4" src="/img/item4.svg" alt="" />
      <img ref={setItemRef(4)} className="it item5" src="/img/item5.svg" alt="" />
      <img ref={setItemRef(5)} className="it item6" src="/img/item6.svg" alt="" />
      <img ref={setItemRef(6)} className="it item7" src="/img/item7.svg" alt="" />
      <img ref={setItemRef(7)} className="it item8" src="/img/item8.svg" alt="" />

      <img className="hero-mobile-avatar" src="/img/profile.webp" alt="Kishore S" width="126" height="126" fetchPriority="high" decoding="async" />

      <div className="s1 s1content">
        <div className="orange" />

        <div className="texts1 anim-typewriter">
          <div className="line line1">
            <p>01</p>
            <div className="textcontain">
              <h2>
                {t.hero.line1Pre}
                <span>{t.hero.line1Highlight}</span>
                {t.hero.line1Post}
              </h2>
              <div className="hide" />
            </div>
          </div>

          <div className="line line2">
            <p>02</p>
            <div className="textcontain">
              <h2>
                {t.hero.line2Pre}
                <span>{t.hero.line2Design}</span> <img src="/img/design.svg" alt="design" />
                {t.hero.line2Mid}
                <span>{t.hero.line2Dev}</span> <img src="/img/laptop.svg" alt="laptop" />
              </h2>
              <div className="hide" />
            </div>
          </div>

          <div className="line line3">
            <p>03</p>
            <div className="textcontain">
              <h2>
                <span>{t.hero.line3Highlight}</span>
                {t.hero.line3Post}
              </h2>
              <div className="hide" />
            </div>
          </div>
        </div>

        <h4>{t.hero.subtitle}</h4>
      </div>

      <a className="btnsec1" onClick={scrollToScenario} role="button" tabIndex={0}>
        <p>{t.hero.readMore}</p>
        <img src="/img/ardown.svg" alt={t.hero.readMore} />
      </a>
    </section>
  );
}
