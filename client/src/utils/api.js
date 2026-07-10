import axios from 'axios';

const API_BASE_URL = '/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Weather API endpoints
export const weatherAPI = {
  getCurrentWeather: (city) =>
    apiClient.get('/weather/current', { params: { city } }),
  getForecast: (city) =>
    apiClient.get('/weather/forecast', { params: { city } }),
  getSearchHistory: () => apiClient.get('/weather/history'),
  clearSearchHistory: () => apiClient.delete('/weather/history'),
};

// Favorites API endpoints
export const favoritesAPI = {
  getFavorites: () => apiClient.get('/favorites'),
  addFavorite: (favoriteData) =>
    apiClient.post('/favorites', favoriteData),
  removeFavorite: (id) => apiClient.delete(`/favorites/${id}`),
  removeFavoriteByCity: (city, country) =>
    apiClient.delete('/favorites', { params: { city, country } }),
};

// Health check
export const checkHealth = () => apiClient.get('/health');

export default apiClient;
