// API Configuration Constants
export const OPENWEATHER_BASE_URL = 'https://api.openweathermap.org/data/2.5';
export const WEATHER_CACHE_DURATION = 30 * 60 * 1000; // 30 minutes in milliseconds
export const FORECAST_CACHE_DURATION = 60 * 60 * 1000; // 1 hour in milliseconds

// HTTP Status Codes
export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  NOT_FOUND: 404,
  INTERNAL_SERVER_ERROR: 500,
};

// Error Messages
export const ERROR_MESSAGES = {
  CITY_NOT_FOUND: 'City not found. Please try a different search.',
  INVALID_CITY: 'Invalid city name provided.',
  API_ERROR: 'Failed to fetch weather data. Please try again later.',
  DATABASE_ERROR: 'Database operation failed.',
  MISSING_API_KEY: 'OpenWeatherMap API key is not configured.',
};
