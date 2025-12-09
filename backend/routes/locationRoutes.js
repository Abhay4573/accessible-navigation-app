const express = require('express');
const router = express.Router();
const {
  searchLocations,
  getLocationDetails,
  getAccessibilityInfo,
} = require('../controllers/locationController');

/**
 * @route   GET /api/locations/search
 * @desc    Search for locations
 * @access  Public
 */
router.get('/search', searchLocations);

/**
 * @route   GET /api/locations/:id
 * @desc    Get location details
 * @access  Public
 */
router.get('/:id', getLocationDetails);

/**
 * @route   GET /api/locations/:id/accessibility
 * @desc    Get accessibility information for a location
 * @access  Public
 */
router.get('/:id/accessibility', getAccessibilityInfo);

module.exports = router;
