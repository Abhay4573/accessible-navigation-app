const express = require('express');
const router = express.Router();
const {
  planRoute,
  getRouteAlternatives,
  optimizeRoute,
  getIndoorRoute,
} = require('../controllers/routeController');

/**
 * @route   POST /api/routes/plan
 * @desc    Plan an accessible route
 * @access  Public
 */
router.post('/plan', planRoute);

/**
 * @route   POST /api/routes/alternatives
 * @desc    Get alternative routes
 * @access  Public
 */
router.post('/alternatives', getRouteAlternatives);

/**
 * @route   POST /api/routes/optimize
 * @desc    Optimize route based on accessibility needs
 * @access  Public
 */
router.post('/optimize', optimizeRoute);

/**
 * @route   POST /api/routes/indoor
 * @desc    Get indoor navigation route
 * @access  Public
 */
router.post('/indoor', getIndoorRoute);

module.exports = router;
