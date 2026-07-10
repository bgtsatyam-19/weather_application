import express from 'express';
import {
  getCurrentWeather,
  getForecast,
  getSearchHistory,
  clearSearchHistory,
} from '../controllers/weatherController.js';

const router = express.Router();

/**
 * GET /api/weather/current
 * Fetch current weather data for a city
 * Query params: city (required)
 */
router.get('/current', getCurrentWeather);

/**
 * GET /api/weather/forecast
 * Fetch weather forecast for a city
 * Query params: city (required)
 */
router.get('/forecast', getForecast);

/**
 * GET /api/weather/history
 * Get search history
 */
router.get('/history', getSearchHistory);

/**
 * DELETE /api/weather/history
 * Clear search history
 */
router.delete('/history', clearSearchHistory);

export default router;
