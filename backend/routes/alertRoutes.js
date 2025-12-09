const express = require('express');
const router = express.Router();
const {
  getAlerts,
  getAlertById,
  createAlert,
  updateAlert,
  deleteAlert,
  getAlertsByLocation,
} = require('../controllers/alertController');

/**
 * @route   GET /api/alerts
 * @desc    Get all active alerts
 * @access  Public
 */
router.get('/', getAlerts);

/**
 * @route   GET /api/alerts/:id
 * @desc    Get alert by ID
 * @access  Public
 */
router.get('/:id', getAlertById);

/**
 * @route   POST /api/alerts
 * @desc    Create a new alert
 * @access  Private
 */
router.post('/', createAlert);

/**
 * @route   PUT /api/alerts/:id
 * @desc    Update an alert
 * @access  Private
 */
router.put('/:id', updateAlert);

/**
 * @route   DELETE /api/alerts/:id
 * @desc    Delete an alert
 * @access  Private
 */
router.delete('/:id', deleteAlert);

/**
 * @route   POST /api/alerts/nearby
 * @desc    Get alerts near a location
 * @access  Public
 */
router.post('/nearby', getAlertsByLocation);

module.exports = router;
