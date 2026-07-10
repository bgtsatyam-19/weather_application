import React from 'react';
import {
  getWeatherIconUrl,
  formatTemperature,
  celsiusToFahrenheit,
  formatDate,
} from '../utils/helpers.js';
import '../styles/forecast.css';

const ForecastCard = ({ forecast, isCelsius }) => {
  const [activeTab, setActiveTab] = React.useState('hourly');

  if (!forecast) {
    return null;
  }

  return (
    <div className="forecast-container">
      <h2 className="forecast-title">📊 Forecast</h2>

      <div className="forecast-tabs">
        <button
          className={`forecast-tab ${activeTab === 'hourly' ? 'active' : ''}`}
          onClick={() => setActiveTab('hourly')}
        >
          Hourly
        </button>
        <button
          className={`forecast-tab ${activeTab === 'daily' ? 'active' : ''}`}
          onClick={() => setActiveTab('daily')}
        >
          7-Day
        </button>
      </div>

      {activeTab === 'hourly' && (
        <div className="hourly-forecast">
          {forecast.hourly?.map((item, index) => (
            <div key={index} className="hourly-item glass glass-sm">
              <div className="hourly-time">{item.time}</div>
              <img
                src={getWeatherIconUrl(item.icon)}
                alt={item.condition}
                className="hourly-icon"
              />
              <div className="hourly-temp">
                {isCelsius
                  ? `${item.temperature}°`
                  : `${Math.round(celsiusToFahrenheit(item.temperature))}°`}
              </div>
              <div className="hourly-condition">{item.condition}</div>
              <div style={{ fontSize: '0.75rem', marginTop: '4px' }}>
                💨 {Math.round(item.windSpeed)} km/h
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'daily' && (
        <div className="daily-forecast">
          {forecast.daily?.map((item, index) => (
            <div key={index} className="daily-item glass glass-sm">
              <div className="daily-date">{formatDate(item.date)}</div>
              <img
                src={getWeatherIconUrl(item.icon)}
                alt={item.condition}
                className="daily-icon"
              />
              <div className="daily-condition">{item.condition}</div>
              <div className="daily-temps">
                <span className="daily-min">
                  {isCelsius
                    ? `${item.minTemp}°`
                    : `${Math.round(celsiusToFahrenheit(item.minTemp))}°`}
                </span>
                <span className="daily-max">
                  {isCelsius
                    ? `${item.maxTemp}°`
                    : `${Math.round(celsiusToFahrenheit(item.maxTemp))}°`}
                </span>
              </div>
              <div className="daily-details">
                <span>💧 {item.humidity}%</span>
                <span>💨 {Math.round(item.windSpeed)} km/h</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ForecastCard;
