import React, { useRef, useEffect, useState, useCallback } from 'react';
import './BriceProjects.css';

const projectsData = [
  {
    id: 1,
    title: 'Bykahomes SaaS',
    tag: '.Bykahomes',
    im1: '/img/Byka1.png',
    im2: '/img/Byka2.png',
    gradient: 'linear-gradient(rgb(255, 255, 255), #a8e0e08c, #ffec8b7e, rgb(255, 255, 255))',
    link1: 'https://bykahomes.com/',
    label1: 'Link to the platform',
    link2: '#',
    label2: 'Full-Stack Architecture / Case Study'
  },
  {
    id: 2,
    title: 'Noje Platform',
    tag: '.Noje',
    im1: '/img/Noje 1.png',
    im2: '/img/Noje 2.png',
    gradient: 'linear-gradient(rgb(255, 255, 255), #FFE6C5, rgb(255, 255, 255))',
    link1: '#',
    label1: 'Link to the platform',
    link2: '#',
    label2: 'Web design / Presentation'
  },
  {
    id: 3,
    title: 'Cognitive Nexus',
    tag: '.CognitiveNexus',
    im1: '/img/Champ1.png',
    im2: '/img/Champ2.png',
    gradient: 'linear-gradient(rgb(255, 255, 255), #fbffde, rgb(255, 255, 255))',
    link1: '#',
    label1: 'AI Engine / Platform',
    link2: '#',
    label2: 'Vector Retrieval Architecture'
  },
  {
    id: 4,
    title: 'Zequin Intelligent Care',
    tag: '.Zequin',
    im1: '/img/Zeq1.png',
    im2: '/img/Zeq2.png',
    gradient: 'linear-gradient(rgb(255, 255, 255), #E2F8FF, rgb(255, 255, 255))',
    link1: '#',
    label1: 'Live Digital Experience',
    link2: '#',
    label2: 'Brand & UX Architecture'
  },
  {
    id: 5,
    title: 'Period Hygiene Flagship',
    tag: '.Period',
    im1: '/img/pe.png',
    im2: '/img/pe2.png',
    gradient: 'linear-gradient(rgb(255, 255, 255), #E9FFFF, rgb(255, 255, 255))',
    link1: '#',
    label1: 'Case Study / Live Experience',
    link2: '#',
    label2: 'Design & Code Presentation'
  },
  {
    id: 6,
    title: 'Mackin Legal Group',
    tag: '.Mackin',
    im1: '/img/ma.png',
    im2: '/img/ma2.png',
    gradient: 'linear-gradient(rgb(255, 255, 255), #d5ffe1, rgb(255, 255, 255))',
    link1: '#',
    label1: 'Enterprise Web Portal',
    link2: '#',
    label2: 'Full-Stack Engineering'
  }
];

export default function BriceProjects() {
  const cardsRef = useRef(null);
  const containerRef = useRef(null);
  const scrollAnimRef = useRef(null);

  // Vertical arrow positions
  const [rightArrowY, setRightArrowY] = useState(null);
  const [leftArrowY, setLeftArrowY] = useState(null);
  const [isHoverRight, setIsHoverRight] = useState(false);
  const [isHoverLeft, setIsHoverLeft] = useState(false);
  const [canScrollLeft, setCanScrollLeft] = useState(false);

  // Check scroll position to dynamically show left arrow
  const checkScrollPos = useCallback(() => {
    if (cardsRef.current) {
      setCanScrollLeft(cardsRef.current.scrollLeft > 5);
    }
  }, []);

  // Continuous smooth auto-scroll on hover all the way to 0 or end
  const startScroll = (speed) => {
    stopScroll();
    const step = () => {
      if (cardsRef.current) {
        cardsRef.current.scrollLeft += speed;
        checkScrollPos();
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

  // Right zone hover & vertical mouse tracking
  const handleMouseMoveRight = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const relativeY = e.clientY - rect.top;
    const clampedY = Math.max(30, Math.min(rect.height - 30, relativeY));
    setRightArrowY(clampedY);
  };

  const handleMouseEnterRight = (e) => {
    setIsHoverRight(true);
    handleMouseMoveRight(e);
    startScroll(8);
  };

  const handleMouseLeaveRight = () => {
    setIsHoverRight(false);
    setRightArrowY(null);
    stopScroll();
  };

  // Left zone hover & vertical mouse tracking
  const handleMouseMoveLeft = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const relativeY = e.clientY - rect.top;
    const clampedY = Math.max(30, Math.min(rect.height - 30, relativeY));
    setLeftArrowY(clampedY);
  };

  const handleMouseEnterLeft = (e) => {
    setIsHoverLeft(true);
    handleMouseMoveLeft(e);
    startScroll(-8);
  };

  const handleMouseLeaveLeft = () => {
    setIsHoverLeft(false);
    setLeftArrowY(null);
    stopScroll();
  };

  useEffect(() => {
    const cardsEl = cardsRef.current;
    if (cardsEl) {
      cardsEl.addEventListener('scroll', checkScrollPos);
      checkScrollPos();
      return () => {
        cardsEl.removeEventListener('scroll', checkScrollPos);
        stopScroll();
      };
    }
  }, [checkScrollPos]);

  return (
    <>
      <div id="realisation" />
      <section className="sec5" id="sec5">
        <h2>
          My best projects <img src="/img/starss.svg" alt="stars" className="stars-title-icon" />
        </h2>

        {/* Outer relative container for cards + vertical floating navigation arrows */}
        <div className="cards-wrapper" ref={containerRef}>
          {/* Project Cards Row */}
          <div className="cards" ref={cardsRef}>
            {projectsData.map((project) => (
              <div
                key={project.id}
                className="card"
                style={{
                  backgroundColor: '#F5FFF8',
                  backgroundImage: project.gradient
                }}
              >
                <div className="img">
                  <img className="im1" src={project.im1} alt={project.title} />
                  <img src={project.im2} alt={project.title} />
                </div>

                <h4>{project.tag}</h4>

                <div className="lien">
                  <img src="/img/out.svg" alt="External link" />
                  <a href={project.link1} target="_blank" rel="noreferrer">
                    {project.label1}
                  </a>
                  <a href={project.link2} target="_blank" rel="noreferrer">
                    {project.label2}
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Left Hover Zone & Vertically Movable Black Arrow Key */}
          <div
            className={`nav-hover-zone nav-prev-zone ${canScrollLeft ? 'active' : ''}`}
            onMouseEnter={handleMouseEnterLeft}
            onMouseMove={handleMouseMoveLeft}
            onMouseLeave={handleMouseLeaveLeft}
          >
            <div
              className={`nav-arrow-btn nav-arrow-left ${isHoverLeft ? 'hovered' : ''}`}
              style={{
                top: leftArrowY !== null ? `${leftArrowY}px` : '50%',
                transform: `translateY(-50%) ${isHoverLeft ? 'scale(1.1)' : 'scale(1)'}`
              }}
            >
              <img src="/img/back.svg" alt="Previous" className="nav-arrow-img" />
            </div>
          </div>

          {/* Right Hover Zone & Vertically Movable Black Arrow Key */}
          <div
            className="nav-hover-zone nav-next-zone active"
            onMouseEnter={handleMouseEnterRight}
            onMouseMove={handleMouseMoveRight}
            onMouseLeave={handleMouseLeaveRight}
          >
            <div
              className={`nav-arrow-btn nav-arrow-right ${isHoverRight ? 'hovered' : ''}`}
              style={{
                top: rightArrowY !== null ? `${rightArrowY}px` : '50%',
                transform: `translateY(-50%) ${isHoverRight ? 'scale(1.1)' : 'scale(1)'}`
              }}
            >
              <img src="/img/next.svg" alt="Next" className="nav-arrow-img" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
