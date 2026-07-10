import express from 'express';
import {
  getFavorites,
  addFavorite,
  removeFavorite,
  removeFavoriteByCity,
} from '../controllers/favoriteController.js';

const router = express.Router();

/**
 * GET /api/favorites
 * Get all favorite cities
 */
router.get('/', getFavorites);

/**
 * POST /api/favorites
 * Add a city to favorites
 * Body: { city, country, latitude, longitude }
 */
router.post('/', addFavorite);

/**
 * DELETE /api/favorites/:id
 * Remove a favorite by ID
 */
router.delete('/:id', removeFavorite);

/**
 * DELETE /api/favorites
 * Remove a favorite by city and country
 * Query params: city, country
 */
router.delete('/', removeFavoriteByCity);

export default router;
