import React, { useEffect, useState } from 'react';
import siteConfig from '../../config/siteConfig';
import './BriceLoader.css';

export default function BriceLoader({ onLoaded }) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fast non-blocking loader timing for optimal LCP
    const timer = setTimeout(() => {
      setLoading(false);
      if (onLoaded) onLoaded();
    }, 650);

    return () => clearTimeout(timer);
  }, [onLoaded]);

  if (!loading) return null;

  return (
    <div className={`brice-loader-container ${!loading ? 'en' : ''}`}>
      <div className="loader-center-wrap chargement">
        <div className="loader-logo-row">
          <span className="logo-square" />
          <span className="logo-text font-display">
            {siteConfig.name || "Kishore"}
          </span>
        </div>
      </div>
    </div>
  );
}
