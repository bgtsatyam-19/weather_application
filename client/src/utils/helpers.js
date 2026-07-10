// Get OpenWeatherMap weather icon URL
export const getWeatherIconUrl = (iconCode) => {
  return `https://openweathermap.org/img/wn/${iconCode}@4x.png`;
};

// Format temperature
export const formatTemperature = (temp, isCelsius = true) => {
  if (isCelsius) {
    return `${temp}°C`;
  }
  const fahrenheit = (temp * 9) / 5 + 32;
  return `${Math.round(fahrenheit)}°F`;
};

// Convert Celsius to Fahrenheit
export const celsiusToFahrenheit = (celsius) => {
  return (celsius * 9) / 5 + 32;
};

// Convert Fahrenheit to Celsius
export const fahrenheitToCelsius = (fahrenheit) => {
  return ((fahrenheit - 32) * 5) / 9;
};

// Determine weather type for theme styling
export const getWeatherType = (condition) => {
  const condition_lower = condition.toLowerCase();
  if (condition_lower.includes('rain')) return 'rainy';
  if (condition_lower.includes('cloud')) return 'cloudy';
  if (condition_lower.includes('clear') || condition_lower.includes('sunny'))
    return 'sunny';
  if (condition_lower.includes('snow')) return 'snow';
  if (condition_lower.includes('storm')) return 'storm';
  if (condition_lower.includes('mist') || condition_lower.includes('fog'))
    return 'mist';
  return 'cloudy';
};

// Format date
export const formatDate = (dateString) => {
  const date = new Date(dateString);
  const options = { weekday: 'short', month: 'short', day: 'numeric' };
  return date.toLocaleDateString('en-US', options);
};

// Format time
export const formatTime = (dateString) => {
  const date = new Date(dateString);
  const options = { hour: '2-digit', minute: '2-digit', hour12: true };
  return date.toLocaleTimeString('en-US', options);
};
