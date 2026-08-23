import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

import { initGsapAnimations } from '../animations/gsapEngine';
import { initSmoothScroll } from '../animations/smoothScroll';

import BriceHero from '../components/Brice/BriceHero';
import BriceTitleStory from '../components/Brice/BriceTitleStory';
import BriceScenario from '../components/Brice/BriceScenario';
import BriceStrategyShowcase from '../components/Brice/BriceStrategyShowcase';
import BriceFAQ from '../components/Brice/BriceFAQ';
import BriceProjects from '../components/Brice/BriceProjects';
import BriceReviews from '../components/Brice/BriceReviews';
import BriceAbout from '../components/Brice/BriceAbout';

export default function Home({ onOpenContact }) {
  const location = useLocation();

  // Initialize smooth scroll & GSAP ScrollTriggers
  useEffect(() => {
    const cleanupGsap = initGsapAnimations();
    const smoothScroll = initSmoothScroll();

    return () => {
      if (cleanupGsap) cleanupGsap();
      if (smoothScroll && smoothScroll.destroy) smoothScroll.destroy();
    };
  }, []);

  return (
    <div className="content main-content">
      {/* 01. Hero (.sec1) */}
      <BriceHero onOpenContact={onOpenContact} />

      {/* 02. Pinned Title Story (.title) */}
      <BriceTitleStory />

      {/* 03. Conversational Scenario (.sec2) */}
      <BriceScenario />

      {/* 04. Strategy & Device Showcase (.sec3 & .sec4) */}
      <BriceStrategyShowcase />

      {/* 05. Pricing & Post-Launch FAQ (.faq) */}
      <BriceFAQ onOpenContact={onOpenContact} />

      {/* 06. Projects Showcase (.sec5 / #realisation) */}
      <BriceProjects />

      {/* 07. Client Reviews (.secav) */}
      <BriceReviews />

      {/* 08. About Me & Stack (.sec6) */}
      <BriceAbout />
    </div>
  );
}
