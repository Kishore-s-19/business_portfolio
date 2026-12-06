import React, { useState } from 'react';
import siteConfig from '../../config/siteConfig';
import { useLanguage } from '../../context/LanguageContext';
import './BriceAbout.css';

export default function BriceAbout() {
  const [modalContent, setModalContent] = useState(null);
  const { t } = useLanguage();

  const openPrivacyModal = (e) => {
    e.preventDefault();
    setModalContent('privacy');
  };

  const openLegalModal = (e) => {
    e.preventDefault();
    setModalContent('legal');
  };

  return (
    <>
      <section className="sec6" id="sec6">
        <div>
          <div className="txt">
            <h1>{siteConfig.name.toUpperCase()}</h1>
            <h3>{t.about.role}</h3>
            <h5>{t.about.h5One}</h5>
            <p>{t.about.pOne}</p>
            <h5>{t.about.h5Two}</h5>
            <p>{t.about.pTwo}</p>
            <a href={siteConfig.linkedin} target="_blank" rel="noreferrer">
              {t.about.linkedin}
            </a>
          </div>

          <div className="comp">
            <div className="cdes">
              <h4>{t.about.designTitle}</h4>
              <div className="citem">
                <img src="/img/item1.svg" alt="Figma" />
                <img src="/img/item2.svg" alt="Adobe XD" />
                <img src="/img/item21.svg" alt="Adobe Illustrator" />
                <img src="/img/item22.svg" alt="Adobe Photoshop" />
              </div>
            </div>

            <div className="cdev">
              <h4>{t.about.devTitle}</h4>
              <div className="citem">
                <img src="/img/item3.svg" alt="CSS3" />
                <img src="/img/item4.svg" alt="HTML5" />
                <img src="/img/item5.svg" alt="JavaScript" />
                <img src="/img/item6.svg" alt="React" />
                <img src="/img/item7.svg" alt="Laravel" />
                <img src="/img/item8.svg" alt="WordPress" />
              </div>
            </div>
          </div>
        </div>

        <div className="bottom">
          <div>
            © {siteConfig.statusYear} {siteConfig.name}{' '}
            <a href="#privacy" id="privacy-policy-link" onClick={openPrivacyModal}>
              {t.about.privacy}
            </a>{' '}
            |{' '}
            <a href="#legal" id="legal-notice-link" onClick={openLegalModal}>
              {t.about.legal}
            </a>
          </div>
        </div>
      </section>

      {modalContent && (
        <div id="myModal" className="modal" style={{ display: 'block' }} onClick={() => setModalContent(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <span className="close" onClick={() => setModalContent(null)}>
              &times;
            </span>
            {modalContent === 'privacy' ? (
              <div id="modal-text">
                <h2>{t.about.privacyTitle}</h2>
                <p>{t.about.privacyIntro}</p>
                <h3>{t.about.privacyS1}</h3>
                <ul>
                  {t.about.privacyItems.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
                <h3>{t.about.privacyS2}</h3>
                <p>{t.about.privacyS2Text}</p>
                <h3>{t.about.privacyS3}</h3>
                <p>
                  {t.about.privacyS3Text} {siteConfig.email}.
                </p>
              </div>
            ) : (
              <div id="modal-text">
                <h2>{t.about.legalTitle}</h2>
                <h3>{t.about.legalS1}</h3>
                <p>
                  <strong>{t.about.legalName}</strong> {siteConfig.name}
                  <br />
                  <strong>{t.about.legalEmail}</strong> {siteConfig.email}
                  <br />
                  <strong>{t.about.legalPhone}</strong> {siteConfig.phone}
                </p>
                <h3>{t.about.legalS2}</h3>
                <p>{t.about.legalS2Text}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
