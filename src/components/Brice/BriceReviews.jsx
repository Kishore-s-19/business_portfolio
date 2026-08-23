import React from 'react';
import './BriceReviews.css';

const reviewsData = [
  {
    name: 'Pierre',
    role: 'CEO, Bykaomes',
    text: '"I gave Kishore free rein to engineer my entire platform. Very professional and above all very responsive. I am really more than satisfied with the result. I highly recommend Kishore! I look forward to continuing the evolution of the platform with his technical expertise."'
  },
  {
    name: 'Xénia',
    role: 'Partner, Noje be',
    text: '"Very high-end professional encounter with Kishore. Even across different timezones, Kishore has always been proactive and delivered ahead of schedule. Always attentive to product vision, he builds exceptional web software."'
  },
  {
    name: 'Riaz',
    role: 'CEO, Dealrun',
    text: '"Kishore was attentive and delivered a result on time. The output was top-notch, bringing fresh architecture and intelligent automation to our platform. Highly recommend."'
  }
];

export default function BriceReviews() {
  return (
    <section className="secav" id="secav">
      <div className="back">
        <div className="backbottom"><span /></div>
      </div>
      <h2>
        They trusted me <img src="/img/review-star2.svg" alt="stars" className="review-stars-icon" />
      </h2>
      <div className="reviews">
        {reviewsData.map((rev, idx) => (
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
