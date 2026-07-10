import React from 'react';
import {
  getWeatherIconUrl,
  formatTemperature,
  celsiusToFahrenheit,
  getWeatherType,
} from '../utils/helpers.js';
import '../styles/weather.css';

const WeatherCard = ({
  weather,
  isCelsius,
  onRefresh,
  loading,
  onAddFavorite,
  isFavorited,
}) => {
  if (!weather) {
    return null;
  }

  const weatherType = getWeatherType(weather.condition);
  const temp = isCelsius ? weather.temperature : Math.round(celsiusToFahrenheit(weather.temperature));
  const feelsLike = isCelsius
    ? weather.feelsLike
    : Math.round(celsiusToFahrenheit(weather.feelsLike));

  return (
    <div className={`weather-card glass glass-lg ${weatherType}`}>
      <div className="weather-header">
        <div>
          <div className="weather-location">
            {weather.city}, {weather.country}
          </div>
        </div>
        <button
          className={`control-button ${isFavorited ? 'favorited' : ''}`}
          onClick={() => onAddFavorite(weather)}
          title={isFavorited ? 'Remove from favorites' : 'Add to favorites'}
          aria-label="Toggle favorite"
        >
          {isFavorited ? '⭐' : '☆'}
        </button>
      </div>

      <div className="weather-main">
        <div>
          <img
            src={getWeatherIconUrl(weather.icon)}
            alt={weather.condition}
            className="weather-icon"
          />
        </div>
        <div>
          <div className="weather-temp">{temp}°</div>
          <div className="weather-condition">{weather.description}</div>
        </div>
      </div>

      <div className="weather-grid">
        <div className="weather-detail glass-sm">
          <div className="weather-detail-label">Feels Like</div>
          <div className="weather-detail-value">{feelsLike}°</div>
        </div>

        <div className="weather-detail glass-sm">
          <div className="weather-detail-label">Humidity</div>
          <div className="weather-detail-value">{weather.humidity}%</div>
        </div>

        <div className="weather-detail glass-sm">
          <div className="weather-detail-label">Wind Speed</div>
          <div className="weather-detail-value">
            {Math.round(weather.windSpeed)} km/h
          </div>
        </div>

        <div className="weather-detail glass-sm">
          <div className="weather-detail-label">Pressure</div>
          <div className="weather-detail-value">{weather.pressure} hPa</div>
        </div>

        <div className="weather-detail glass-sm">
          <div className="weather-detail-label">Visibility</div>
          <div className="weather-detail-value">{weather.visibility} km</div>
        </div>

        <div className="weather-detail glass-sm">
          <div className="weather-detail-label">Cloudiness</div>
          <div className="weather-detail-value">{weather.cloudiness}%</div>
        </div>
      </div>

      <button
        className={`refresh-button ${loading ? 'loading' : ''}`}
        onClick={onRefresh}
        disabled={loading}
        style={{ marginTop: '20px' }}
        aria-label="Refresh weather data"
      >
        {loading ? '⟳ Refreshing...' : '⟳ Refresh'}
      </button>
    </div>
  );
};

export default WeatherCard;
