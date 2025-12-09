const Alert = require('../models/Alert');

/**
 * Get all active alerts
 * @route   GET /api/alerts
 */
exports.getAlerts = async (req, res) => {
  try {
    const { type, severity } = req.query;
    
    let query = { isActive: true };
    
    if (type) {
      query.type = type;
    }
    
    if (severity) {
      query.severity = severity;
    }

    const alerts = await Alert.find(query)
      .sort({ createdAt: -1 })
      .limit(50);

    res.json({
      success: true,
      count: alerts.length,
      data: alerts,
    });
  } catch (error) {
    console.error('Get alerts error:', error);
    res.status(500).json({
      success: false,
      message: 'Error getting alerts',
      error: error.message,
    });
  }
};

/**
 * Get alert by ID
 * @route   GET /api/alerts/:id
 */
exports.getAlertById = async (req, res) => {
  try {
    const alert = await Alert.findById(req.params.id);

    if (!alert) {
      return res.status(404).json({
        success: false,
        message: 'Alert not found',
      });
    }

    res.json({
      success: true,
      data: alert,
    });
  } catch (error) {
    console.error('Get alert error:', error);
    res.status(500).json({
      success: false,
      message: 'Error getting alert',
      error: error.message,
    });
  }
};

/**
 * Create a new alert
 * @route   POST /api/alerts
 */
exports.createAlert = async (req, res) => {
  try {
    const alertData = req.body;

    const alert = await Alert.create(alertData);

    res.status(201).json({
      success: true,
      data: alert,
    });
  } catch (error) {
    console.error('Create alert error:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating alert',
      error: error.message,
    });
  }
};

/**
 * Update an alert
 * @route   PUT /api/alerts/:id
 */
exports.updateAlert = async (req, res) => {
  try {
    const alert = await Alert.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!alert) {
      return res.status(404).json({
        success: false,
        message: 'Alert not found',
      });
    }

    res.json({
      success: true,
      data: alert,
    });
  } catch (error) {
    console.error('Update alert error:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating alert',
      error: error.message,
    });
  }
};

/**
 * Delete an alert
 * @route   DELETE /api/alerts/:id
 */
exports.deleteAlert = async (req, res) => {
  try {
    const alert = await Alert.findByIdAndDelete(req.params.id);

    if (!alert) {
      return res.status(404).json({
        success: false,
        message: 'Alert not found',
      });
    }

    res.json({
      success: true,
      message: 'Alert deleted successfully',
    });
  } catch (error) {
    console.error('Delete alert error:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting alert',
      error: error.message,
    });
  }
};

/**
 * Get alerts near a location
 * @route   POST /api/alerts/nearby
 */
exports.getAlertsByLocation = async (req, res) => {
  try {
    const { latitude, longitude, radius = 5000 } = req.body;

    if (!latitude || !longitude) {
      return res.status(400).json({
        success: false,
        message: 'Latitude and longitude are required',
      });
    }

    // Find alerts within radius (in meters)
    const alerts = await Alert.find({
      isActive: true,
      'location.coordinates': {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: [longitude, latitude],
          },
          $maxDistance: radius,
        },
      },
    }).limit(20);

    res.json({
      success: true,
      count: alerts.length,
      data: alerts,
    });
  } catch (error) {
    console.error('Get nearby alerts error:', error);
    res.status(500).json({
      success: false,
      message: 'Error getting nearby alerts',
      error: error.message,
    });
  }
};
