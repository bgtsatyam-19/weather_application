import { useState, useEffect, useCallback } from 'react';

// Hook for managing temperature unit (Celsius/Fahrenheit)
export const useTemperatureUnit = () => {
  const [isCelsius, setIsCelsius] = useState(() => {
    const stored = localStorage.getItem('weatherApp_isCelsius');
    return stored !== null ? stored === 'true' : true; // Default to Celsius
  });

  const toggleUnit = useCallback(() => {
    setIsCelsius((prev) => {
      const newValue = !prev;
      localStorage.setItem('weatherApp_isCelsius', newValue);
      return newValue;
    });
  }, []);

  return { isCelsius, toggleUnit, unit: isCelsius ? '°C' : '°F' };
};
