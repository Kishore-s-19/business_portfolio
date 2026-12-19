import React, { useState, lazy, Suspense } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { useLanguage } from './context/LanguageContext';

import BriceLoader from './components/Brice/BriceLoader';
import SidebarMenu from './components/Brice/SidebarMenu';
import BriceContactDrawer from './components/Brice/BriceContactDrawer';

import Home from './pages/Home';
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'));

export default function App() {
  const [contactDrawerOpen, setContactDrawerOpen] = useState(false);
  const [cookiePopupOpen, setCookiePopupOpen] = useState(false);
  const location = useLocation();
  const { t } = useLanguage();

  const handleOpenContact = () => setContactDrawerOpen(true);
  const handleCloseContact = () => setContactDrawerOpen(false);

  const handleOpenCookiePopup = () => setCookiePopupOpen(true);
  const handleCloseCookiePopup = () => setCookiePopupOpen(false);

  return (
    <div className="app-layout">
      <BriceLoader />

      <SidebarMenu />

      <BriceContactDrawer
        isOpen={contactDrawerOpen}
        onClose={handleCloseContact}
      />

      {/* Fixed Right Work With Me Button (#boutontr) */}
      <a
        id="boutontr"
        onClick={handleOpenContact}
        role="button"
        tabIndex={0}
        aria-label={t.cta.aria}
      >
        <h4>
          {t.cta.work} <br /> {t.cta.withMe}
        </h4>
        <div className="ar">
          <img src="/img/aright.svg" alt={t.cta.aria} />
        </div>
      </a>

      {/* Cookie Manager Button */}
      {!cookiePopupOpen && (
        <button
          className="cookie-manager-btn"
          id="cookie-manager-btn"
          onClick={handleOpenCookiePopup}
          aria-label="Manage Cookies"
        >
          <img src="/img/cookie.svg" alt="Cookie" />
        </button>
      )}

      {/* Cookie Popup Modal */}
      {cookiePopupOpen && (
        <div className="cookie-popup" id="cookie-popup">
          <h4>{t.cookie.title}</h4>
          <p>{t.cookie.body}</p>
          <div className="cookie-buttons">
            <button className="accept" onClick={handleCloseCookiePopup}>
              {t.cookie.accept}
            </button>
            <button className="decline" onClick={handleCloseCookiePopup}>
              {t.cookie.decline}
            </button>
          </div>
        </div>
      )}

      <Suspense fallback={null}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home onOpenContact={handleOpenContact} />} />
          <Route path="/work/:slug" element={<ProjectDetail onOpenContact={handleOpenContact} />} />
          <Route path="*" element={<Home onOpenContact={handleOpenContact} />} />
        </Routes>
      </Suspense>
    </div>
  );
}
