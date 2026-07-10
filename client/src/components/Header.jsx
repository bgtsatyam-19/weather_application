import React from 'react';
import '../styles/header.css';

const Header = ({ isCelsius, onToggleUnit, isDarkMode, onToggleDarkMode }) => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="header-logo">
          🌤️ WeatherHub
        </div>

        <div className="header-controls">
          <button
            className="control-button temperature-toggle"
            onClick={onToggleUnit}
            title="Toggle temperature unit"
            aria-label={`Switch to ${isCelsius ? 'Fahrenheit' : 'Celsius'}`}
          >
            {isCelsius ? '°C / °F' : '°F / °C'}
          </button>

          <button
            className={`dark-mode-toggle ${isDarkMode ? 'active' : ''}`}
            onClick={onToggleDarkMode}
            title="Toggle dark mode"
            aria-label="Toggle dark mode"
          >
            <div className="toggle-circle"></div>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
