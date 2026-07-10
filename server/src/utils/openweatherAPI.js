import axios from 'axios';
import { ERROR_MESSAGES } from '../config/constants.js';
import weatherCache from './weatherCache.js';

// Free weather API - Open-Meteo (no API key required!)
const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const WEATHER_URL = 'https://api.open-meteo.com/v1/forecast';

// Get city coordinates from name
const getCityCoordinates = async (city) => {
  try {
    const response = await axios.get(GEOCODING_URL, {
      params: {
        name: city,
        count: 1,
        language: 'en',
        format: 'json',
      },
    });

    if (!response.data.results || response.data.results.length === 0) {
      throw new Error(ERROR_MESSAGES.CITY_NOT_FOUND);
    }

    const location = response.data.results[0];
    return {
      city: location.name,
      country: location.country,
      latitude: location.latitude,
      longitude: location.longitude,
    };
  } catch (error) {
    throw new Error(ERROR_MESSAGES.CITY_NOT_FOUND);
  }
};

// Fetch current weather data for a city
export const fetchCurrentWeather = async (city) => {
  try {
    const cacheKey = `weather_${city}`;
    const cached = weatherCache.get(cacheKey);

    if (cached) {
      console.log(`Cache hit for ${city}`);
      return cached;
    }

    // Get coordinates first
    const coordinates = await getCityCoordinates(city);

    // Fetch weather data
    const response = await axios.get(WEATHER_URL, {
      params: {
        latitude: coordinates.latitude,
        longitude: coordinates.longitude,
        current: 'temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m,weather_code',
        temperature_unit: 'celsius',
        wind_speed_unit: 'kmh',
        timezone: 'auto',
      },
    });

    if (response.status === 200) {
      const weatherData = formatWeatherData(response.data, coordinates);
      weatherCache.set(cacheKey, weatherData);
      return weatherData;
    }

    throw new Error(ERROR_MESSAGES.API_ERROR);
  } catch (error) {
    if (error.message.includes('not found')) {
      throw new Error(ERROR_MESSAGES.CITY_NOT_FOUND);
    }
    throw new Error(ERROR_MESSAGES.API_ERROR);
  }
};

// Fetch 7-day forecast data
export const fetchForecast = async (city) => {
  try {
    const cacheKey = `forecast_${city}`;
    const cached = weatherCache.get(cacheKey);

    if (cached) {
      console.log(`Forecast cache hit for ${city}`);
      return cached;
    }

    // Get coordinates first
    const coordinates = await getCityCoordinates(city);

    // Fetch forecast data
    const response = await axios.get(WEATHER_URL, {
      params: {
        latitude: coordinates.latitude,
        longitude: coordinates.longitude,
        hourly: 'temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m',
        daily: 'weather_code,temperature_2m_max,temperature_2m_min,relative_humidity_2m_max,wind_speed_10m_max',
        temperature_unit: 'celsius',
        wind_speed_unit: 'kmh',
        timezone: 'auto',
        forecast_days: 7,
      },
    });

    if (response.status === 200) {
      const forecastData = formatForecastData(response.data, coordinates);
      weatherCache.set(cacheKey, forecastData);
      return forecastData;
    }

    throw new Error(ERROR_MESSAGES.API_ERROR);
  } catch (error) {
    if (error.message.includes('not found')) {
      throw new Error(ERROR_MESSAGES.CITY_NOT_FOUND);
    }
    throw new Error(ERROR_MESSAGES.API_ERROR);
  }
};

// Convert WMO weather codes to condition descriptions
const getWeatherCondition = (code) => {
  const weatherCodes = {
    0: { main: 'Clear', description: 'Clear sky', icon: '01d' },
    1: { main: 'Cloudy', description: 'Mainly clear', icon: '02d' },
    2: { main: 'Cloudy', description: 'Partly cloudy', icon: '03d' },
    3: { main: 'Cloudy', description: 'Overcast', icon: '04d' },
    45: { main: 'Fog', description: 'Foggy', icon: '50d' },
    48: { main: 'Fog', description: 'Depositing rime fog', icon: '50d' },
    51: { main: 'Rain', description: 'Light drizzle', icon: '09d' },
    53: { main: 'Rain', description: 'Moderate drizzle', icon: '09d' },
    55: { main: 'Rain', description: 'Dense drizzle', icon: '09d' },
    61: { main: 'Rain', description: 'Slight rain', icon: '10d' },
    63: { main: 'Rain', description: 'Moderate rain', icon: '10d' },
    65: { main: 'Rain', description: 'Heavy rain', icon: '10d' },
    71: { main: 'Snow', description: 'Slight snow', icon: '13d' },
    73: { main: 'Snow', description: 'Moderate snow', icon: '13d' },
    75: { main: 'Snow', description: 'Heavy snow', icon: '13d' },
    77: { main: 'Snow', description: 'Snow grains', icon: '13d' },
    80: { main: 'Rain', description: 'Slight rain showers', icon: '09d' },
    81: { main: 'Rain', description: 'Moderate rain showers', icon: '09d' },
    82: { main: 'Rain', description: 'Violent rain showers', icon: '09d' },
    85: { main: 'Snow', description: 'Slight snow showers', icon: '13d' },
    86: { main: 'Snow', description: 'Heavy snow showers', icon: '13d' },
    80: { main: 'Thunderstorm', description: 'Thunderstorm', icon: '11d' },
    81: { main: 'Thunderstorm', description: 'Thunderstorm with rain', icon: '11d' },
    82: { main: 'Thunderstorm', description: 'Thunderstorm with heavy rain', icon: '11d' },
  };

  return weatherCodes[code] || { main: 'Unknown', description: 'Unknown', icon: '01d' };
};

// Format Open-Meteo weather data to our standard format
const formatWeatherData = (data, coordinates) => {
  const current = data.current;
  const condition = getWeatherCondition(current.weather_code);

  return {
    city: coordinates.city,
    country: coordinates.country,
    latitude: coordinates.latitude,
    longitude: coordinates.longitude,
    temperature: Math.round(current.temperature_2m),
    feelsLike: Math.round(current.apparent_temperature),
    condition: condition.main,
    description: condition.description,
    icon: condition.icon,
    humidity: current.relative_humidity_2m,
    pressure: 1013, // Open-Meteo doesn't provide pressure in basic query
    windSpeed: Math.round(current.wind_speed_10m),
    visibility: 10, // Open-Meteo doesn't provide visibility
    cloudiness: 0,
    rainChance: 0,
    uvIndex: 0,
    lastUpdated: new Date(),
  };
};

// Format Open-Meteo forecast data
const formatForecastData = (data, coordinates) => {
  const hourlyData = data.hourly;
  const dailyData = data.daily;

  // Format hourly forecast (next 8 hours)
  const hourly = hourlyData.time.slice(0, 8).map((time, index) => {
    const condition = getWeatherCondition(hourlyData.weather_code[index]);
    return {
      time: new Date(time).toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
      }),
      temperature: Math.round(hourlyData.temperature_2m[index]),
      condition: condition.main,
      icon: condition.icon,
      windSpeed: Math.round(hourlyData.wind_speed_10m[index]),
      humidity: hourlyData.relative_humidity_2m[index],
    };
  });

  // Format daily forecast (7 days)
  const daily = dailyData.time.map((date, index) => {
    const condition = getWeatherCondition(dailyData.weather_code[index]);
    return {
      date: new Date(date).toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
      }),
      minTemp: Math.round(dailyData.temperature_2m_min[index]),
      maxTemp: Math.round(dailyData.temperature_2m_max[index]),
      condition: condition.main,
      icon: condition.icon,
      humidity: dailyData.relative_humidity_2m_max[index],
      windSpeed: Math.round(dailyData.wind_speed_10m_max[index]),
    };
  });

  return {
    city: coordinates.city,
    country: coordinates.country,
    hourly,
    daily,
  };
};
