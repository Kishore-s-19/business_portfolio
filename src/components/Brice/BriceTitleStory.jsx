import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import './BriceTitleStory.css';

export default function BriceTitleStory() {
  const { lang, t } = useLanguage();

  return (
    <div className={`title ${lang === 'ta' ? 'lang-ta' : ''}`} id="title-story">
      <div className="orange" />
      <div className="texttitle anim-typewriter">
        <div className="line line1">
          <p>01</p>
          <div className="textcontain">
            <h5>{t.story.l1}</h5>
            <div className="hide" />
          </div>
        </div>
        <div className="line line2">
          <p>02</p>
          <div className="textcontain">
            <h5><span>{t.story.l2Highlight}</span>{t.story.l2Post}</h5>
            <div className="hide" />
          </div>
        </div>
        <div className="line line3">
          <p>03</p>
          <div className="textcontain">
            <h5>{t.story.l3}</h5>
            <div className="hide" />
          </div>
        </div>
        <div className="line line4">
          <p>04</p>
          <div className="textcontain">
            <h5><span>{t.story.l4Highlight}</span>{t.story.l4Post}</h5>
            <div className="hide" />
          </div>
        </div>
        <div className="line line5">
          <p>05</p>
          <div className="textcontain">
            <h5>{t.story.l5}</h5>
            <div className="hide" />
          </div>
        </div>
        <div className="line line6">
          <p>06</p>
          <div className="textcontain">
            <h5>{t.story.l6Pre}<span>{t.story.l6Highlight}</span>{t.story.l6Post}</h5>
            <div className="hide" />
          </div>
        </div>
        <div className="line line7">
          <p>07</p>
          <div className="textcontain">
            <h5>{t.story.l7Pre}<span>{t.story.l7Highlight}</span>{t.story.l7Post}</h5>
            <div className="hide" />
          </div>
        </div>
        <div className="line line8">
          <p>08</p>
          <div className="textcontain">
            <h5>
              {t.story.l8Pre}
              {lang === 'ta' ? (
                <>
                  <span>{t.story.l8Highlight2}</span>{t.story.l8Mid}<span>{t.story.l8Highlight1}</span>{t.story.l8Post}
                </>
              ) : (
                <>
                  <span>{t.story.l8Highlight1}</span>{t.story.l8Mid}<span>{t.story.l8Highlight2}</span>{t.story.l8Post}
                </>
              )}
            </h5>
            <div className="hide" />
          </div>
        </div>
        <div className="line line9">
          <p>09</p>
          <div className="textcontain">
            <h5>{t.story.l9}</h5>
            <div className="hide" />
          </div>
        </div>
        <div className="line line10">
          <p>10</p>
          <div className="textcontain">
            <h5>{t.story.l10}</h5>
            <div className="hide" />
          </div>
        </div>
      </div>
    </div>
  );
}
