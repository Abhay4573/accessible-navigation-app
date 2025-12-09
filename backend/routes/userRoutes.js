const express = require('express');
const router = express.Router();
const {
  registerUser,
  loginUser,
  getUserProfile,
  updateUserProfile,
  updatePreferences,
  getSavedLocations,
  addSavedLocation,
  deleteSavedLocation,
  getNavigationHistory,
} = require('../controllers/userController');

/**
 * @route   POST /api/users/register
 * @desc    Register a new user
 * @access  Public
 */
router.post('/register', registerUser);

/**
 * @route   POST /api/users/login
 * @desc    Login user
 * @access  Public
 */
router.post('/login', loginUser);

/**
 * @route   GET /api/users/profile
 * @desc    Get user profile
 * @access  Private
 */
router.get('/profile', getUserProfile);

/**
 * @route   PUT /api/users/profile
 * @desc    Update user profile
 * @access  Private
 */
router.put('/profile', updateUserProfile);

/**
 * @route   PUT /api/users/preferences
 * @desc    Update user preferences
 * @access  Private
 */
router.put('/preferences', updatePreferences);

/**
 * @route   GET /api/users/locations
 * @desc    Get saved locations
 * @access  Private
 */
router.get('/locations', getSavedLocations);

/**
 * @route   POST /api/users/locations
 * @desc    Add saved location
 * @access  Private
 */
router.post('/locations', addSavedLocation);

/**
 * @route   DELETE /api/users/locations/:id
 * @desc    Delete saved location
 * @access  Private
 */
router.delete('/locations/:id', deleteSavedLocation);

/**
 * @route   GET /api/users/history
 * @desc    Get navigation history
 * @access  Private
 */
router.get('/history', getNavigationHistory);

module.exports = router;
