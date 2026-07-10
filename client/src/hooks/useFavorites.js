import { useState, useCallback, useEffect } from 'react';
import { favoritesAPI } from '../utils/api.js';

// Hook for managing favorite cities
export const useFavorites = () => {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchFavorites = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await favoritesAPI.getFavorites();
      setFavorites(response.data.data || []);
    } catch (err) {
      console.error('Fetch favorites error:', err);
      setError('Failed to fetch favorites');
    } finally {
      setLoading(false);
    }
  }, []);

  const addFavorite = useCallback(async (favoriteData) => {
    try {
      const response = await favoritesAPI.addFavorite(favoriteData);
      setFavorites((prev) => [response.data.data, ...prev]);
      return response.data;
    } catch (err) {
      console.error('Add favorite error:', err);
      throw err;
    }
  }, []);

  const removeFavorite = useCallback(async (id) => {
    try {
      await favoritesAPI.removeFavorite(id);
      setFavorites((prev) => prev.filter((fav) => fav._id !== id));
    } catch (err) {
      console.error('Remove favorite error:', err);
      throw err;
    }
  }, []);

  const isFavorited = useCallback(
    (city, country) => {
      return favorites.some((fav) => fav.city === city && fav.country === country);
    },
    [favorites]
  );

  // Load favorites on mount
  useEffect(() => {
    fetchFavorites();
  }, []);

  return {
    favorites,
    loading,
    error,
    fetchFavorites,
    addFavorite,
    removeFavorite,
    isFavorited,
  };
};
