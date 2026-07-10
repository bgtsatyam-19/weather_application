import React, { useState, useEffect, useCallback } from 'react';
import Header from '../components/Header.jsx';
import SearchInput from '../components/SearchInput.jsx';
import WeatherCard from '../components/WeatherCard.jsx';
import WeatherSkeleton from '../components/WeatherSkeleton.jsx';
import ForecastCard from '../components/ForecastCard.jsx';
import ForecastSkeleton from '../components/ForecastSkeleton.jsx';
import FavoritesSection from '../components/FavoritesSection.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import SuccessMessage from '../components/SuccessMessage.jsx';
import { useWeather } from '../hooks/useWeather.js';
import { useFavorites } from '../hooks/useFavorites.js';
import { useDarkMode } from '../hooks/useDarkMode.js';
import { useTemperatureUnit } from '../hooks/useTemperatureUnit.js';

const HomePage = () => {
  const { weather, forecast, loading, error, fetchWeather, fetchForecast, clearWeather } =
    useWeather();
  const { favorites, addFavorite, removeFavorite, isFavorited } = useFavorites();
  const { isDarkMode, toggleDarkMode } = useDarkMode();
  const { isCelsius, toggleUnit } = useTemperatureUnit();
  const [successMessage, setSuccessMessage] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [currentCity, setCurrentCity] = useState('London');

  // Initial weather load
  useEffect(() => {
    fetchWeather(currentCity);
    fetchForecast(currentCity);
  }, []);

  const handleSearch = useCallback(
    (city) => {
      setCurrentCity(city);
      fetchWeather(city);
      fetchForecast(city);
    },
    [fetchWeather, fetchForecast]
  );

  const handleRefresh = useCallback(() => {
    fetchWeather(currentCity);
    fetchForecast(currentCity);
  }, [currentCity, fetchWeather, fetchForecast]);

  const handleAddFavorite = useCallback(async () => {
    if (!weather) return;

    try {
      if (isFavorited(weather.city, weather.country)) {
        // Remove from favorites
        const fav = favorites.find(
          (f) => f.city === weather.city && f.country === weather.country
        );
        if (fav) {
          await removeFavorite(fav._id);
          setSuccessMessage('Removed from favorites');
        }
      } else {
        // Add to favorites
        await addFavorite({
          city: weather.city,
          country: weather.country,
          latitude: weather.latitude,
          longitude: weather.longitude,
        });
        setSuccessMessage('Added to favorites');
      }
      setShowSuccess(true);
    } catch (err) {
      console.error('Error managing favorite:', err);
    }
  }, [weather, isFavorited, favorites, addFavorite, removeFavorite]);

  const handleRemoveFavorite = useCallback(
    async (id) => {
      try {
        await removeFavorite(id);
        setSuccessMessage('Removed from favorites');
        setShowSuccess(true);
      } catch (err) {
        console.error('Error removing favorite:', err);
      }
    },
    [removeFavorite]
  );

  const handleFavoriteCitySelect = useCallback(
    (city) => {
      handleSearch(city);
    },
    [handleSearch]
  );

  return (
    <div className="fade-in">
      <Header
        isCelsius={isCelsius}
        onToggleUnit={toggleUnit}
        isDarkMode={isDarkMode}
        onToggleDarkMode={toggleDarkMode}
      />

      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
        <SearchInput onSearch={handleSearch} loading={loading} />

        {error && (
          <ErrorMessage message={error} onDismiss={() => clearWeather()} />
        )}

        <SuccessMessage
          message={successMessage}
          visible={showSuccess}
          onDismiss={() => setShowSuccess(false)}
        />

        {loading ? <WeatherSkeleton /> : <WeatherCard
          weather={weather}
          isCelsius={isCelsius}
          onRefresh={handleRefresh}
          loading={loading}
          onAddFavorite={handleAddFavorite}
          isFavorited={weather ? isFavorited(weather.city, weather.country) : false}
        />}

        {loading ? <ForecastSkeleton /> : <ForecastCard
          forecast={forecast}
          isCelsius={isCelsius}
        />}

        <FavoritesSection
          favorites={favorites}
          onCitySelect={handleFavoriteCitySelect}
          onRemove={handleRemoveFavorite}
          isFavorited={isFavorited}
        />
      </main>

      <footer
        style={{
          textAlign: 'center',
          padding: '40px 20px',
          borderTop: '1px solid var(--border-color)',
          marginTop: '60px',
          color: 'var(--text-tertiary)',
        }}
      >
        <p>🌍 WeatherHub © 2024 | Built with MERN Stack</p>
      </footer>
    </div>
  );
};

export default HomePage;
