import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import siteConfig from '../../config/siteConfig';
import './StudioLoader.css';

export default function StudioLoader({ onLoaded }) {
  const [progress, setProgress] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    const duration = 1200; // Snappy 1.2s
    const startTime = performance.now();

    const updateLoader = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progressRatio = Math.min(elapsed / duration, 1);
      
      // Luxury ease-out cubic
      const easedProgress = Math.floor(
        (1 - Math.pow(1 - progressRatio, 3)) * 100
      );
      
      setProgress(easedProgress);

      if (progressRatio < 1) {
        requestAnimationFrame(updateLoader);
      } else {
        setProgress(100);
        setTimeout(() => {
          setIsFinished(true);
          if (onLoaded) onLoaded();
        }, 250);
      }
    };

    const animId = requestAnimationFrame(updateLoader);
    return () => cancelAnimationFrame(animId);
  }, [onLoaded]);

  return (
    <AnimatePresence>
      {!isFinished && (
        <motion.div
          className="studio-loader-overlay"
          initial={{ opacity: 1 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.9, ease: [0.85, 0, 0.15, 1] }
          }}
        >
          {/* Background Ambient Glow */}
          <div className="loader-ambient-glow" />

          <div className="loader-content">
            {/* Monogram / Studio Initial */}
            <motion.div
              className="loader-monogram"
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="monogram-letter font-display">K</span>
              <div className="monogram-beacon" />
            </motion.div>

            {/* Typography Status */}
            <div className="loader-meta">
              <div className="loader-title font-mono">
                {siteConfig.name} // DIGITAL STUDIO
              </div>
              <div className="loader-subtitle font-sans">
                AI SOFTWARE & CREATIVE ENGINEERING
              </div>
            </div>

            {/* Progress Counter & Bar */}
            <div className="loader-progress-wrap">
              <div className="loader-progress-bar-track">
                <div
                  className="loader-progress-bar-fill"
                  style={{ width: `${progress}%` }}
                />
              </div>
              
              <div className="loader-counter-row font-mono">
                <span className="loader-status-text">INITIALIZING CORE</span>
                <span className="loader-percent-num">
                  {progress < 10 ? `0${progress}` : progress}%
                </span>
              </div>
            </div>
          </div>

          {/* Footer Metadata */}
          <div className="loader-footer font-mono">
            <span>[ SYSTEM: 2026.08 ]</span>
            <span>[ ALL SYSTEMS OPERATIONAL ]</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
