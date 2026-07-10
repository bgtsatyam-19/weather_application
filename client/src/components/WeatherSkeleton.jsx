import React from 'react';
import '../styles/skeleton.css';

const WeatherSkeleton = () => {
  return (
    <div className="weather-skeleton glass glass-lg">
      <div className="skeleton-header">
        <div className="skeleton skeleton-location"></div>
        <div className="skeleton skeleton-icon"></div>
      </div>

      <div className="skeleton-main">
        <div className="skeleton skeleton-temp"></div>
        <div>
          <div className="skeleton skeleton-condition"></div>
          <div className="skeleton skeleton-condition" style={{ width: '180px' }}></div>
        </div>
      </div>

      <div className="skeleton-grid">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="skeleton skeleton-detail glass-sm">
            <div className="skeleton skeleton-label"></div>
            <div className="skeleton skeleton-value"></div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: '20px' }}>
        <div className="skeleton skeleton-button"></div>
      </div>
    </div>
  );
};

export default WeatherSkeleton;
