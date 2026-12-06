import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import './BriceFAQ.css';

export default function BriceFAQ() {
  const { t } = useLanguage();

  return (
    <section className="faq" id="faq">
      <div className="faq1 faq2">
        <div className="left">
          <img src="/img/devis.svg" alt="Quote" />
          <h4>
            {t.faq.q1Line1} <br /> {t.faq.q1Line2}
          </h4>
        </div>
        <div className="hr" />
        <p>
          {t.faq.a1Pre}
          <strong>{t.faq.a1Highlight}</strong>
          {t.faq.a1Post}
        </p>
      </div>

      <div className="faq1 faq3">
        <div className="left">
          <img src="/img/settings.svg" alt="Settings" />
          <h4>{t.faq.q2}</h4>
        </div>
        <div className="hr" />
        <p>{t.faq.a2}</p>
      </div>

      <div className="faq1 faq5">
        <div className="left">
          <img src="/img/moon.svg" alt="Maintenance" />
          <h4>{t.faq.q3}</h4>
        </div>
        <div className="hr" />
        <p>{t.faq.a3}</p>
      </div>
    </section>
  );
}
