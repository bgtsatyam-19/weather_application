import React from 'react';
import '../styles/skeleton.css';

const ForecastSkeleton = () => {
  return (
    <div className="forecast-skeleton">
      <div className="skeleton skeleton-forecast-title"></div>

      <div style={{ display: 'flex', gap: '12px', marginBottom: '20px' }}>
        <div className="skeleton" style={{ width: '100px', height: '32px' }}></div>
        <div className="skeleton" style={{ width: '100px', height: '32px' }}></div>
      </div>

      <div className="forecast-skeleton-items">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="forecast-skeleton-item skeleton glass-sm">
            <div className="skeleton skeleton-time"></div>
            <div className="skeleton skeleton-icon"></div>
            <div className="skeleton skeleton-temp"></div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ForecastSkeleton;
