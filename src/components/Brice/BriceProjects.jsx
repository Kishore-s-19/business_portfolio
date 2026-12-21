import React, { useRef, useState } from 'react';
import siteConfig from '../../config/siteConfig';
import { useLanguage } from '../../context/LanguageContext';
import './BriceProjects.css';

export default function BriceProjects() {
  const cardsRef = useRef(null);
  const scrollAnimRef = useRef(null);
  const [nextCursor, setNextCursor] = useState({ visible: false, x: 0, y: 0 });
  const [prevCursor, setPrevCursor] = useState({ visible: false, x: 0, y: 0 });
  const { t } = useLanguage();

  const projectsData = [
    {
      id: 1,
      title: 'Groomup E-commerce Platform',
      tag: '.Groomup',
      im1: '/projects/kishore/groomup-v2.webp',
      im2: '/projects/kishore/groomup-ui-v2.webp',
      gradient: 'linear-gradient(rgb(255, 255, 255), #E2DFD9, rgb(255, 255, 255))',
      bgColor: '#F5F4F0',
      links: [
        { href: 'https://groomup-app.vercel.app/', label: t.projects.liveDemo },
        { href: 'https://github.com/Kishore-s-19/GroomupApp', label: t.projects.github },
      ],
    },
    {
      id: 2,
      title: 'Journey Car Rentals',
      tag: '.JourneyCarRentals',
      im1: '/projects/kishore/journeycarrentals-v2.webp',
      im2: '/projects/kishore/journeycarrentals-routes-v2.webp',
      gradient: 'linear-gradient(rgb(255, 255, 255), #F9D8D6, rgb(255, 255, 255))',
      bgColor: '#FFF5F5',
      links: [
        { href: 'https://www.journeycarrentals.in/', label: t.projects.liveDemo },
      ],
    },
    {
      id: 3,
      title: 'Hershey-Product-site',
      tag: '.Hersheys',
      im1: '/projects/kishore/hershey.webp',
      im2: '/img/hershey-desktop-ref.webp',
      gradient: 'linear-gradient(rgb(255, 255, 255), #F5DFCE, rgb(255, 255, 255))',
      bgColor: '#FBF5F0',
      links: [
        { href: 'https://product-site-hershey.vercel.app/', label: t.projects.liveDemo },
        { href: 'https://github.com/Kishore-s-19/Product-site_Hershey', label: t.projects.github },
      ],
    },
    {
      id: 4,
      title: 'MenuAR – QR-Based Augmented Reality Menu',
      tag: '.MenuAR',
      im1: '/projects/kishore/menuar.webp',
      im2: '/projects/kishore/menuar.webp',
      gradient: 'linear-gradient(rgb(255, 255, 255), #FFE6C5, rgb(255, 255, 255))',
      bgColor: '#FFF9F0',
      links: [
        { href: 'https://menu-ar-tau.vercel.app/restaurant', label: t.projects.liveDemo },
        { href: 'https://github.com/Kishore-s-19/MenuAR', label: t.projects.github },
      ],
    },
    {
      id: 5,
      title: 'Portfolio Website',
      tag: '.Portfolio',
      im1: '/projects/kishore/portfolio.webp',
      im2: '/projects/kishore/portfolio-skills.webp',
      gradient: 'linear-gradient(rgb(255, 255, 255), #E4E4E7, rgb(255, 255, 255))',
      bgColor: '#F4F4F5',
      links: [
        { href: 'https://kishore-portfolio-beta.vercel.app/', label: t.projects.livePortfolio },
        { href: 'https://github.com/Kishore-s-19/Portfolio', label: t.projects.github },
      ],
    },
  ];

  const startScroll = (speed) => {
    stopScroll();
    const step = () => {
      if (cardsRef.current) {
        cardsRef.current.scrollLeft += speed;
      }
      scrollAnimRef.current = requestAnimationFrame(step);
    };
    scrollAnimRef.current = requestAnimationFrame(step);
  };

  const stopScroll = () => {
    if (scrollAnimRef.current) {
      cancelAnimationFrame(scrollAnimRef.current);
      scrollAnimRef.current = null;
    }
  };

  const handleNextMove = (e) => {
    setNextCursor({ visible: true, x: e.pageX, y: e.pageY });
  };

  const handlePrevMove = (e) => {
    setPrevCursor({ visible: true, x: e.pageX, y: e.pageY });
  };

  return (
    <>
      <div id="realisation" />
      <section className="sec5" id="sec5">
        <h2>
          {t.projects.heading} <img src="/img/starss.svg" alt="stars" />
        </h2>

        <div className="cards" ref={cardsRef}>
          {projectsData.map((project, idx) => (
            <div
              key={project.id}
              id={idx === 0 ? 'first' : undefined}
              className="card"
              style={{
                backgroundColor: project.bgColor,
                backgroundImage: project.gradient,
              }}
            >
              <div className="img">
                <img className="im1" src={project.im1} alt={project.title} loading="lazy" decoding="async" />
                <img src={project.im2} alt={project.title} loading="lazy" decoding="async" />
              </div>

              <h4>{project.tag}</h4>

              <div className="lien">
                <img src="/img/out.svg" alt="External link" />
                {project.links.map((lnk, i) => (
                  <a key={i} href={lnk.href} target="_blank" rel="noreferrer">
                    {lnk.label}
                  </a>
                ))}
              </div>
            </div>
          ))}

          <div
            id="prev"
            onMouseEnter={(e) => {
              startScroll(-7);
              handlePrevMove(e);
            }}
            onMouseMove={handlePrevMove}
            onMouseLeave={() => {
              stopScroll();
              setPrevCursor((p) => ({ ...p, visible: false }));
            }}
          />

          <div
            id="next"
            onMouseEnter={(e) => {
              startScroll(7);
              handleNextMove(e);
            }}
            onMouseMove={handleNextMove}
            onMouseLeave={() => {
              stopScroll();
              setNextCursor((p) => ({ ...p, visible: false }));
            }}
          >
            <img src="/img/next.svg" alt="Next" width="32" />
          </div>
        </div>

        <h3 className="autre">
          {t.projects.morePre}
          <a href={siteConfig.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          {t.projects.moreMid}
          <a href={siteConfig.github} target="_blank" rel="noreferrer">
            Github
          </a>
          {t.projects.morePost}
        </h3>
      </section>

      <img
        id="nextimg"
        src="/img/next.svg"
        alt=""
        className={nextCursor.visible ? 'visible' : ''}
        style={{ left: `${nextCursor.x}px`, top: `${nextCursor.y}px` }}
      />
      <img
        id="previmg"
        src="/img/backk.svg"
        alt=""
        className={prevCursor.visible ? 'visible' : ''}
        style={{ left: `${prevCursor.x}px`, top: `${prevCursor.y}px` }}
      />
    </>
  );
}
