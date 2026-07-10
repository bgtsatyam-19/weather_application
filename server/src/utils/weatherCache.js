// In-memory cache for weather data to reduce API calls
// Production apps should use Redis for distributed caching

class WeatherCache {
  constructor() {
    this.cache = new Map();
  }

  // Set cache with expiration time
  set(key, value, duration = 30 * 60 * 1000) {
    const expirationTime = Date.now() + duration;
    this.cache.set(key, {
      data: value,
      expiresAt: expirationTime,
    });
  }

  // Get cached value if not expired
  get(key) {
    const cached = this.cache.get(key);

    if (!cached) {
      return null;
    }

    // Check if cache has expired
    if (Date.now() > cached.expiresAt) {
      this.cache.delete(key);
      return null;
    }

    return cached.data;
  }

  // Clear specific cache entry
  delete(key) {
    this.cache.delete(key);
  }

  // Clear all cache
  clear() {
    this.cache.clear();
  }

  // Get cache size for monitoring
  size() {
    return this.cache.size;
  }
}

export default new WeatherCache();
