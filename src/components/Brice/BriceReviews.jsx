import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import './BriceReviews.css';

export default function BriceReviews() {
  const { t } = useLanguage();

  return (
    <section className="secav" id="secav">
      <div className="back">
        <div className="backbottom"><span /></div>
      </div>
      <h2>
        {t.reviews.heading} <img src="/img/review-star2.svg" alt="stars" className="review-stars-icon" />
      </h2>
      <div className="reviews">
        {t.reviews.items.map((rev, idx) => (
          <div key={idx} className="review-card">
            <div className="client-info">
              <h4>{rev.name}</h4>
              <p>{rev.role}</p>
            </div>
            <p className="client-review">{rev.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
