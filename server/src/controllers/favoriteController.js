import Favorite from '../models/Favorite.js';
import { AppError, asyncHandler } from '../utils/errorHandler.js';

// Get all favorite cities
export const getFavorites = asyncHandler(async (req, res) => {
  const favorites = await Favorite.find().sort({ addedAt: -1 });

  res.json({
    success: true,
    data: favorites,
  });
});

// Add a city to favorites
export const addFavorite = asyncHandler(async (req, res) => {
  const { city, country, latitude, longitude } = req.body;

  if (!city || !country || latitude === undefined || longitude === undefined) {
    throw new AppError('City, country, latitude, and longitude are required', 400);
  }

  // Check if already exists
  const existing = await Favorite.findOne({ city, country });
  if (existing) {
    throw new AppError('City is already in favorites', 400);
  }

  const favorite = await Favorite.create({
    city,
    country,
    latitude,
    longitude,
  });

  res.status(201).json({
    success: true,
    data: favorite,
  });
});

// Remove a city from favorites
export const removeFavorite = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const favorite = await Favorite.findByIdAndDelete(id);

  if (!favorite) {
    throw new AppError('Favorite not found', 404);
  }

  res.json({
    success: true,
    message: 'Favorite removed',
    data: favorite,
  });
});

// Remove favorite by city name
export const removeFavoriteByCity = asyncHandler(async (req, res) => {
  const { city, country } = req.query;

  if (!city || !country) {
    throw new AppError('City and country are required', 400);
  }

  const favorite = await Favorite.findOneAndDelete({ city, country });

  if (!favorite) {
    throw new AppError('Favorite not found', 404);
  }

  res.json({
    success: true,
    message: 'Favorite removed',
    data: favorite,
  });
});
