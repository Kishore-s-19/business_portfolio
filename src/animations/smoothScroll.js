import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * Calibrated momentum smooth scroll matching reference behavior
 * Based on the reference's smoothScroll implementation (speed: 1.2, inertia: 0.95)
 */
export function initSmoothScroll() {
  let isRunning = true;
  let speed = 0;
  const scrollSpeed = 1.2;
  const inertia = 0.95;
  let animId = null;

  // On touch/mobile, use native smooth scroll
  if (window.innerWidth < 1025 || 'ontouchstart' in window) {
    return { destroy: () => {} };
  }

  const onWheel = (e) => {
    // If scrolling inside contact drawer or modal, let it scroll naturally
    if (e.target.closest('.contact') || e.target.closest('.modal')) {
      return;
    }

    e.preventDefault();
    const direction = e.deltaY;
    speed += direction < 0 ? -(Math.abs(direction) * 0.45 * scrollSpeed) : (Math.abs(direction) * 0.45 * scrollSpeed);
    
    // Clamp speed limit to avoid excessive acceleration
    speed = Math.max(-120, Math.min(120, speed));

    if (!animId) {
      animId = requestAnimationFrame(step);
    }
  };

  const step = () => {
    if (!isRunning) return;

    speed *= inertia;
    const currentScroll = window.scrollY || document.documentElement.scrollTop;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const nextScroll = Math.max(0, Math.min(maxScroll, currentScroll + speed));

    window.scrollTo(0, nextScroll);
    ScrollTrigger.update();

    if (Math.abs(speed) > 0.2) {
      animId = requestAnimationFrame(step);
    } else {
      speed = 0;
      animId = null;
    }
  };

  window.addEventListener('wheel', onWheel, { passive: false });

  return {
    destroy: () => {
      isRunning = false;
      if (animId) cancelAnimationFrame(animId);
      window.removeEventListener('wheel', onWheel);
    }
  };
}
