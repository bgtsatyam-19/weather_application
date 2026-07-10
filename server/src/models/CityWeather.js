import mongoose from 'mongoose';

// Schema for storing weather data for cities
const cityWeatherSchema = new mongoose.Schema(
  {
    city: {
      type: String,
      required: true,
      trim: true,
    },
    country: {
      type: String,
      required: true,
    },
    latitude: {
      type: Number,
      required: true,
    },
    longitude: {
      type: Number,
      required: true,
    },
    temperature: {
      type: Number,
      required: true,
    },
    feelsLike: {
      type: Number,
      required: true,
    },
    condition: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    icon: {
      type: String,
      required: true,
    },
    humidity: {
      type: Number,
      required: true,
    },
    pressure: {
      type: Number,
      required: true,
    },
    windSpeed: {
      type: Number,
      required: true,
    },
    visibility: {
      type: Number,
      required: true,
    },
    cloudiness: {
      type: Number,
      default: 0,
    },
    rainChance: {
      type: Number,
      default: 0,
    },
    uvIndex: {
      type: Number,
      default: 0,
    },
    lastUpdated: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

// Add index to optimize queries
cityWeatherSchema.index({ city: 1, country: 1 });
cityWeatherSchema.index({ lastUpdated: 1 });

const CityWeather = mongoose.model('CityWeather', cityWeatherSchema);

export default CityWeather;
