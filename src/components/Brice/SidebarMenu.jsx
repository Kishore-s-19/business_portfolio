import React, { useState } from 'react';
import siteConfig from '../../config/siteConfig';
import { scrollToHero, scrollToProjects, scrollToAbout } from '../../animations/gsapEngine';
import './SidebarMenu.css';

export default function SidebarMenu() {
  const [activeIdx, setActiveIdx] = useState(0);

  const handleNav = (idx, scrollFn) => {
    setActiveIdx(idx);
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

  return (
    <>
      {/* Fixed Left Sidebar Menu */}
      <aside className="menu menuh">
        {/* Profile Avatar */}
        <img
          id="imgprofil"
          src="/img/profile.png"
          alt="Profile Avatar"
          onClick={() => handleNav(0, scrollToHero)}
          role="button"
          tabIndex={0}
        />

        {/* Navigation Items */}
        <nav className="men">
          <a
            onClick={() => handleNav(0, scrollToHero)}
            className={`ac item ${activeIdx === 0 ? 'active select' : ''}`}
            role="button"
            tabIndex={0}
          >
            <img src="/img/acc.svg" alt="Home" />
            <h5>Home</h5>
          </a>

          <a
            onClick={() => handleNav(1, scrollToProjects)}
            className={`rea item ${activeIdx === 1 ? 'active select' : ''}`}
            role="button"
            tabIndex={0}
          >
            <img src="/img/rea.svg" alt="Projects" />
            <h5>Projects</h5>
          </a>

          <a
            onClick={() => handleNav(2, scrollToAbout)}
            className={`qu item ${activeIdx === 2 ? 'active select' : ''}`}
            role="button"
            tabIndex={0}
          >
            <img src="/img/bio.svg" alt="About" />
            <h5>About Me</h5>
          </a>
        </nav>

        {/* Bottom Section: Language Switcher & Social Grid */}
        <div className="sidebar-bottom-wrap">
          {/* Language Switcher */}
          <div className="lang">
            <a href="#" className="active">
              <p>EN</p>
            </a>
            <p className="lang-slash">/</p>
            <a href="#">
              <p>FR</p>
            </a>
          </div>

          {/* 2x2 Social Icons Grid: Instagram, LinkedIn, TikTok, Behance */}
          <div className="reseaux">
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram">
              <img src="/img/in.svg" alt="Instagram" />
            </a>
            <a href={siteConfig.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <img src="/img/ln.svg" alt="LinkedIn" />
            </a>
            <a href="https://www.tiktok.com/" target="_blank" rel="noreferrer" aria-label="TikTok">
              <img src="/img/tt.svg" alt="TikTok" />
            </a>
            <a href="https://www.behance.net/" target="_blank" rel="noreferrer" aria-label="Behance">
              <img src="/img/yt.svg" alt="Behance" />
            </a>
          </div>
        </div>
      </aside>

      {/* Reading Scroll Progress Bar */}
      <div className="progress-container">
        <div className="progress-bar fade2" id="myBar" />
      </div>
    </>
  );
}
