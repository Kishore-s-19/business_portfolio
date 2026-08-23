import React, { useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';

import BriceLoader from './components/Brice/BriceLoader';
import SidebarMenu from './components/Brice/SidebarMenu';
import BriceContactDrawer from './components/Brice/BriceContactDrawer';

import Home from './pages/Home';
import ProjectDetail from './pages/ProjectDetail';

export default function App() {
  const [contactDrawerOpen, setContactDrawerOpen] = useState(false);
  const [cookiePopupOpen, setCookiePopupOpen] = useState(false);
  const location = useLocation();

  const handleOpenContact = () => setContactDrawerOpen(true);
  const handleCloseContact = () => setContactDrawerOpen(false);

  const handleOpenCookiePopup = () => setCookiePopupOpen(true);
  const handleCloseCookiePopup = () => setCookiePopupOpen(false);

  return (
    <div className="app-layout">
      {/* Exact Page Loader */}
      <BriceLoader />

      {/* Fixed Left Sidebar Menu & Vertical Reading Progress Bar */}
      <SidebarMenu />

      {/* Slide-out Contact Drawer */}
      <BriceContactDrawer
        isOpen={contactDrawerOpen}
        onClose={handleCloseContact}
      />

      {/* Fixed Right Work With Me Button (#boutontr) matching reference markup */}
      <a
        id="boutontr"
        onClick={handleOpenContact}
        role="button"
        tabIndex={0}
        aria-label="Work with me"
      >
        <h4>Work <br /> with me</h4>
        <div className="ar">
          <img src="/img/aright.svg" alt="Work with me" />
        </div>
      </a>

      {/* Cookie Manager Button on bottom right */}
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
          <h4>We use cookies</h4>
          <p>
            This site uses cookies to enhance your experience. By continuing to browse this site, you accept our use of cookies.
          </p>
          <div className="cookie-buttons">
            <button className="accept" onClick={handleCloseCookiePopup}>
              Accept
            </button>
            <button className="decline" onClick={handleCloseCookiePopup}>
              Decline
            </button>
          </div>
        </div>
      )}

      {/* Main Routed Content */}
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home onOpenContact={handleOpenContact} />} />
        <Route path="/work/:slug" element={<ProjectDetail onOpenContact={handleOpenContact} />} />
        <Route path="*" element={<Home onOpenContact={handleOpenContact} />} />
      </Routes>
    </div>
  );
}
