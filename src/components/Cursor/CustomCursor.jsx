import React, { useEffect, useState } from 'react';
import './CustomCursor.css';

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [trailingPos, setTrailingPos] = useState({ x: -100, y: -100 });
  const [cursorState, setCursorState] = useState({
    active: false,
    text: '',
    variant: 'default', // 'default' | 'hover' | 'project' | 'drag' | 'text'
    hidden: true
  });

  useEffect(() => {
    // Check if touch device
    const isTouch = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
    if (isTouch) return;

    let mouseX = -100;
    let mouseY = -100;
    let trailX = -100;
    let trailY = -100;
    let animationFrameId;

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setPosition({ x: mouseX, y: mouseY });
      setCursorState((prev) => ({ ...prev, hidden: false }));
    };

    const onMouseLeave = () => {
      setCursorState((prev) => ({ ...prev, hidden: true }));
    };

    const onMouseEnter = () => {
      setCursorState((prev) => ({ ...prev, hidden: false }));
    };

    // Smooth trailing physics
    const loop = () => {
      trailX += (mouseX - trailX) * 0.18;
      trailY += (mouseY - trailY) * 0.18;
      setTrailingPos({ x: trailX, y: trailY });
      animationFrameId = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);
    animationFrameId = requestAnimationFrame(loop);

    // Global listener for interactive elements with data-cursor attributes
    const handleMouseOver = (e) => {
      const target = e.target.closest('[data-cursor], a, button, input, textarea, [role="button"]');
      if (target) {
        const cursorAttr = target.getAttribute('data-cursor');
        const cursorVariant = target.getAttribute('data-cursor-variant') || 'hover';

        if (cursorAttr) {
          setCursorState({
            active: true,
            text: cursorAttr,
            variant: cursorVariant,
            hidden: false
          });
        } else if (target.tagName === 'A' || target.tagName === 'BUTTON' || target.getAttribute('role') === 'button') {
          setCursorState({
            active: true,
            text: '',
            variant: 'hover',
            hidden: false
          });
        }
      } else {
        setCursorState((prev) => ({
          ...prev,
          active: false,
          text: '',
          variant: 'default'
        }));
      }
    };

    document.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      document.removeEventListener('mouseover', handleMouseOver);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  if (cursorState.hidden) return null;

  return (
    <>
      {/* Precision Core Dot */}
      <div
        className={`custom-cursor-dot ${cursorState.active ? 'is-active' : ''}`}
        style={{
          transform: `translate3d(${position.x}px, ${position.y}px, 0)`
        }}
      />

      {/* Fluid Trailing Ring / Badge */}
      <div
        className={`custom-cursor-ring variant-${cursorState.variant} ${cursorState.active ? 'is-active' : ''} ${cursorState.text ? 'has-text' : ''}`}
        style={{
          transform: `translate3d(${trailingPos.x}px, ${trailingPos.y}px, 0)`
        }}
      >
        {cursorState.text && (
          <span className="cursor-label font-mono">{cursorState.text}</span>
        )}
      </div>
    </>
  );
}
