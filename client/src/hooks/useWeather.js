import { useState, useCallback } from 'react';
import { weatherAPI } from '../utils/api.js';

// Hook for fetching weather data
export const useWeather = () => {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchWeather = useCallback(async (city) => {
    if (!city.trim()) {
      setError('Please enter a city name');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await weatherAPI.getCurrentWeather(city);
      setWeather(response.data.data);
    } catch (err) {
      setError(
        err.response?.data?.message || 'Failed to fetch weather data. Please try again.'
      );
      setWeather(null);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchForecast = useCallback(async (city) => {
    if (!city.trim()) {
      return;
    }

    try {
      const response = await weatherAPI.getForecast(city);
      setForecast(response.data.data);
    } catch (err) {
      console.error('Forecast fetch error:', err);
    }
  }, []);

  const clearWeather = useCallback(() => {
    setWeather(null);
    setForecast(null);
    setError(null);
  }, []);

  return {
    weather,
    forecast,
    loading,
    error,
    fetchWeather,
    fetchForecast,
    clearWeather,
  };
};
