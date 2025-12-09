const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

/**
 * Register a new user
 * @route   POST /api/users/register
 */
exports.registerUser = async (req, res) => {
  try {
    const { name, email, password, disabilities } = req.body;

    // Check if user already exists
    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({
        success: false,
        message: 'User already exists',
      });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create user
    user = await User.create({
      name,
      email,
      password: hashedPassword,
      disabilities,
    });

    // Generate JWT token
    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: process.env.JWT_EXPIRE || '7d' }
    );

    res.status(201).json({
      success: true,
      data: {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          disabilities: user.disabilities,
        },
        token,
      },
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({
      success: false,
      message: 'Error registering user',
      error: error.message,
    });
  }
};

/**
 * Login user
 * @route   POST /api/users/login
 */
exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user and include password
    const user = await User.findOne({ email }).select('+password');
    
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials',
      });
    }

    // Check password
    const isMatch = await bcrypt.compare(password, user.password);
    
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials',
      });
    }

    // Generate JWT token
    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: process.env.JWT_EXPIRE || '7d' }
    );

    res.json({
      success: true,
      data: {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          disabilities: user.disabilities,
          preferences: user.preferences,
        },
        token,
      },
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      success: false,
      message: 'Error logging in',
      error: error.message,
    });
  }
};

/**
 * Get user profile
 * @route   GET /api/users/profile
 */
exports.getUserProfile = async (req, res) => {
  try {
    // In production, get user ID from JWT token
    const userId = req.user?.id || req.query.userId;

    const user = await User.findById(userId).select('-password');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    res.json({
      success: true,
      data: user,
    });
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Error getting user profile',
      error: error.message,
    });
  }
};

/**
 * Update user profile
 * @route   PUT /api/users/profile
 */
exports.updateUserProfile = async (req, res) => {
  try {
    const userId = req.user?.id || req.body.userId;
    const updates = req.body;

    // Remove sensitive fields
    delete updates.password;
    delete updates.email;

    const user = await User.findByIdAndUpdate(
      userId,
      updates,
      { new: true, runValidators: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    res.json({
      success: true,
      data: user,
    });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating profile',
      error: error.message,
    });
  }
};

/**
 * Update user preferences
 * @route   PUT /api/users/preferences
 */
exports.updatePreferences = async (req, res) => {
  try {
    const userId = req.user?.id || req.body.userId;
    const { preferences } = req.body;

    const user = await User.findByIdAndUpdate(
      userId,
      { preferences },
      { new: true, runValidators: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    res.json({
      success: true,
      data: user.preferences,
    });
  } catch (error) {
    console.error('Update preferences error:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating preferences',
      error: error.message,
    });
  }
};

/**
 * Get saved locations
 * @route   GET /api/users/locations
 */
exports.getSavedLocations = async (req, res) => {
  try {
    const userId = req.user?.id || req.query.userId;

    const user = await User.findById(userId).select('savedLocations');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    res.json({
      success: true,
      data: user.savedLocations,
    });
  } catch (error) {
    console.error('Get locations error:', error);
    res.status(500).json({
      success: false,
      message: 'Error getting saved locations',
      error: error.message,
    });
  }
};

/**
 * Add saved location
 * @route   POST /api/users/locations
 */
exports.addSavedLocation = async (req, res) => {
  try {
    const userId = req.user?.id || req.body.userId;
    const location = req.body.location;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    user.savedLocations.push(location);
    await user.save();

    res.json({
      success: true,
      data: user.savedLocations,
    });
  } catch (error) {
    console.error('Add location error:', error);
    res.status(500).json({
      success: false,
      message: 'Error adding saved location',
      error: error.message,
    });
  }
};

/**
 * Delete saved location
 * @route   DELETE /api/users/locations/:id
 */
exports.deleteSavedLocation = async (req, res) => {
  try {
    const userId = req.user?.id || req.body.userId;
    const locationId = req.params.id;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    user.savedLocations = user.savedLocations.filter(
      loc => loc._id.toString() !== locationId
    );
    await user.save();

    res.json({
      success: true,
      data: user.savedLocations,
    });
  } catch (error) {
    console.error('Delete location error:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting saved location',
      error: error.message,
    });
  }
};

/**
 * Get navigation history
 * @route   GET /api/users/history
 */
exports.getNavigationHistory = async (req, res) => {
  try {
    const userId = req.user?.id || req.query.userId;
    const limit = parseInt(req.query.limit) || 20;

    const user = await User.findById(userId).select('navigationHistory');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    const history = user.navigationHistory
      .sort((a, b) => b.timestamp - a.timestamp)
      .slice(0, limit);

    res.json({
      success: true,
      data: history,
    });
  } catch (error) {
    console.error('Get history error:', error);
    res.status(500).json({
      success: false,
      message: 'Error getting navigation history',
      error: error.message,
    });
  }
};
