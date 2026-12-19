import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Draggable } from 'gsap/Draggable';
import siteConfig from '../../config/siteConfig';
import { useLanguage } from '../../context/LanguageContext';
import { scrollToHero, scrollToProjects, scrollToAbout } from '../../animations/gsapEngine';
import './SidebarMenu.css';

gsap.registerPlugin(Draggable);

export default function SidebarMenu() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const menRef = useRef(null);
  const { lang, setLang, toggleLang, t } = useLanguage();

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(max-width: 1025px)', () => {
      if (!menRef.current) return;
      const instances = Draggable.create(menRef.current, {
        trigger: '.drag',
        bounds: 'body',
      });
      return () => {
        instances.forEach((d) => d.kill());
      };
    });

    const handleActiveChange = (e) => {
      if (typeof e.detail === 'number') {
        setActiveIdx(e.detail);
      }
    };
    window.addEventListener('nav-active-change', handleActiveChange);

    return () => {
      mm.revert();
      window.removeEventListener('nav-active-change', handleActiveChange);
    };
  }, []);

  const handleNav = (idx, scrollFn) => {
    setActiveIdx(idx);
    setHoveredIdx(null);
    const links = document.querySelectorAll('.men a.item');
    links.forEach((l, i) => {
      if (i === idx) {
        l.classList.add('active', 'select');
      } else {
        l.classList.remove('active', 'select');
      }
    });
    scrollFn();
  };

  const navItems = [
    { idx: 0, cls: 'ac', label: t.nav.home, icon: '/img/acc.svg', action: scrollToHero },
    { idx: 1, cls: 'rea', label: t.nav.projects, icon: '/img/rea.svg', action: scrollToProjects },
    { idx: 2, cls: 'qu', label: t.nav.about, icon: '/img/bio.svg', action: scrollToAbout },
  ];

  const effectiveActiveIdx = hoveredIdx !== null ? hoveredIdx : activeIdx;

  return (
    <>
      <aside className="menu menuh">
        <img
          id="imgprofil"
          src="/img/profile.webp"
          alt="Kishore S Profile Avatar"
          width="175"
          height="175"
          fetchPriority="high"
          decoding="async"
          onClick={() => handleNav(0, scrollToHero)}
          role="button"
          tabIndex={0}
        />

        <nav className="men" ref={menRef}>
          {navItems.map((item) => {
            const isSelected = activeIdx === item.idx;
            const isHighlighted = effectiveActiveIdx === item.idx;
            return (
              <a
                key={item.idx}
                onClick={() => handleNav(item.idx, item.action)}
                onMouseEnter={() => setHoveredIdx(item.idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className={`${item.cls} item ${isSelected ? 'select' : ''} ${isHighlighted ? 'active' : ''}`}
                role="button"
                tabIndex={0}
              >
                <img src={item.icon} alt={item.label} />
                <h5>{item.label}</h5>
              </a>
            );
          })}

          <a
            onClick={toggleLang}
            className="ang"
            role="button"
            tabIndex={0}
            aria-label="Switch Language"
          >
            <h4>{t.nav.mobileToggle}</h4>
          </a>
          <img className="drag" src="/img/drag.svg" alt="Drag navigation" />
        </nav>

        <div className="sidebar-bottom-wrap">
          <div className="lang">
            <a
              onClick={() => setLang('en')}
              className={lang === 'en' ? 'active' : ''}
              role="button"
              tabIndex={0}
            >
              <p>EN</p>
            </a>
            <p className="lang-slash">/</p>
            <a
              onClick={() => setLang('ta')}
              className={lang === 'ta' ? 'active' : ''}
              role="button"
              tabIndex={0}
            >
              <p>தமிழ்</p>
            </a>
          </div>

          <div className="reseaux">
            <a className="rleft" href={siteConfig.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
              <img src="/img/in.svg" alt="Instagram" />
            </a>
            <a href={siteConfig.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <img src="/img/ln.svg" alt="LinkedIn" />
            </a>
            <a className="rleft" href={siteConfig.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp">
              <img src="/img/wa.svg" alt="WhatsApp" />
            </a>
            <a href={siteConfig.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <img src="/img/gh.svg" alt="GitHub" />
            </a>
          </div>
        </div>
      </aside>

      <div className="progress-container">
        <div className="progress-bar" id="myBar" />
      </div>
    </>
  );
}
