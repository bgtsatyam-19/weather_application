import CityWeather from '../models/CityWeather.js';
import SearchHistory from '../models/SearchHistory.js';
import {
  fetchCurrentWeather,
  fetchForecast,
} from '../utils/openweatherAPI.js';
import { AppError, asyncHandler } from '../utils/errorHandler.js';

// Fetch current weather for a city
export const getCurrentWeather = asyncHandler(async (req, res) => {
  const { city } = req.query;

  if (!city) {
    throw new AppError('City name is required', 400);
  }

  // Fetch from OpenWeatherMap API
  const weatherData = await fetchCurrentWeather(city);

  // Save to database
  await CityWeather.findOneAndUpdate(
    { city: weatherData.city, country: weatherData.country },
    weatherData,
    { upsert: true, new: true }
  );

  // Update search history
  await SearchHistory.findOneAndUpdate(
    { city: weatherData.city, country: weatherData.country },
    {
      city: weatherData.city,
      country: weatherData.country,
      latitude: weatherData.latitude,
      longitude: weatherData.longitude,
      $inc: { searchCount: 1 },
      lastSearchedAt: new Date(),
    },
    { upsert: true, new: true }
  );

  res.json({
    success: true,
    data: weatherData,
  });
});

// Fetch weather forecast
export const getForecast = asyncHandler(async (req, res) => {
  const { city } = req.query;

  if (!city) {
    throw new AppError('City name is required', 400);
  }

  const forecastData = await fetchForecast(city);

  res.json({
    success: true,
    data: forecastData,
  });
});

// Get search history
export const getSearchHistory = asyncHandler(async (req, res) => {
  const history = await SearchHistory.find()
    .sort({ lastSearchedAt: -1 })
    .limit(10);

  res.json({
    success: true,
    data: history,
  });
});

// Clear search history
export const clearSearchHistory = asyncHandler(async (req, res) => {
  await SearchHistory.deleteMany({});

  res.json({
    success: true,
    message: 'Search history cleared',
  });
});
