import React from 'react';
import '../styles/favorites.css';
import { getWeatherType } from '../utils/helpers.js';

const FavoritesSection = ({ favorites, onCitySelect, onRemove, isFavorited }) => {
  if (!favorites || favorites.length === 0) {
    return (
      <div className="favorites-section">
        <h2 className="favorites-title">⭐ Favorites</h2>
        <div className="empty-favorites">
          <div className="empty-favorites-icon">🏙️</div>
          <div className="empty-favorites-text">
            No favorite cities yet. Add your favorite cities to quick access their weather!
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="favorites-section">
      <h2 className="favorites-title">⭐ Favorites ({favorites.length})</h2>
      <div className="favorites-grid">
        {favorites.map((fav) => (
          <div
            key={fav._id}
            className={`favorite-card glass glass-sm ${getWeatherType('cloudy')}`}
            onClick={() =>
              onCitySelect(fav.city)
            }
            role="button"
            tabIndex={0}
            aria-label={`${fav.city}, ${fav.country}`}
          >
            <div className="favorite-header">
              <div className="favorite-name">
                {fav.city}
                <div style={{ fontSize: '0.85rem', opacity: '0.7' }}>
                  {fav.country}
                </div>
              </div>
              <button
                className="favorite-remove"
                onClick={(e) => {
                  e.stopPropagation();
                  onRemove(fav._id);
                }}
                title="Remove from favorites"
                aria-label={`Remove ${fav.city} from favorites`}
              >
                ✕
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FavoritesSection;
