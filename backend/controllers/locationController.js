const axios = require('axios');

/**
 * Search for locations
 * @route   GET /api/locations/search
 */
exports.searchLocations = async (req, res) => {
  try {
    const { query, latitude, longitude } = req.query;

    if (!query) {
      return res.status(400).json({
        success: false,
        message: 'Search query is required',
      });
    }

    // In production, integrate with Google Places API or similar
    // For now, return mock data
    const locations = [
      {
        id: '1',
        name: 'Central Hospital',
        address: '123 Main Street, City',
        coordinates: {
          latitude: 40.7128,
          longitude: -74.0060,
        },
        type: 'hospital',
        accessibilityScore: 95,
        features: ['wheelchair_accessible', 'elevator', 'accessible_restroom'],
      },
      {
        id: '2',
        name: 'City Library',
        address: '456 Oak Avenue, City',
        coordinates: {
          latitude: 40.7138,
          longitude: -74.0070,
        },
        type: 'library',
        accessibilityScore: 90,
        features: ['wheelchair_accessible', 'ramp', 'accessible_parking'],
      },
      {
        id: '3',
        name: 'Downtown Shopping Mall',
        address: '789 Elm Street, City',
        coordinates: {
          latitude: 40.7148,
          longitude: -74.0080,
        },
        type: 'shopping_mall',
        accessibilityScore: 88,
        features: ['wheelchair_accessible', 'elevator', 'accessible_restroom', 'accessible_parking'],
      },
    ];

    res.json({
      success: true,
      count: locations.length,
      data: locations,
    });
  } catch (error) {
    console.error('Search locations error:', error);
    res.status(500).json({
      success: false,
      message: 'Error searching locations',
      error: error.message,
    });
  }
};

/**
 * Get location details
 * @route   GET /api/locations/:id
 */
exports.getLocationDetails = async (req, res) => {
  try {
    const { id } = req.params;

    // In production, fetch from database or external API
    const location = {
      id: id,
      name: 'Central Hospital',
      address: '123 Main Street, City, State 12345',
      coordinates: {
        latitude: 40.7128,
        longitude: -74.0060,
      },
      type: 'hospital',
      phone: '+1 (555) 123-4567',
      website: 'https://centralhospital.example.com',
      hours: {
        monday: '24/7',
        tuesday: '24/7',
        wednesday: '24/7',
        thursday: '24/7',
        friday: '24/7',
        saturday: '24/7',
        sunday: '24/7',
      },
      accessibilityScore: 95,
      rating: 4.5,
      reviews: 250,
    };

    res.json({
      success: true,
      data: location,
    });
  } catch (error) {
    console.error('Get location details error:', error);
    res.status(500).json({
      success: false,
      message: 'Error getting location details',
      error: error.message,
    });
  }
};

/**
 * Get accessibility information for a location
 * @route   GET /api/locations/:id/accessibility
 */
exports.getAccessibilityInfo = async (req, res) => {
  try {
    const { id } = req.params;

    // In production, fetch from database
    const accessibilityInfo = {
      locationId: id,
      wheelchairAccessible: true,
      features: [
        {
          name: 'Entrance',
          accessible: true,
          details: 'Automatic doors, ramp available',
        },
        {
          name: 'Parking',
          accessible: true,
          details: '10 accessible parking spaces near entrance',
        },
        {
          name: 'Elevator',
          accessible: true,
          details: '3 elevators with braille buttons and audio announcements',
        },
        {
          name: 'Restrooms',
          accessible: true,
          details: 'Accessible restrooms on all floors',
        },
        {
          name: 'Signage',
          accessible: true,
          details: 'Large print and braille signage throughout',
        },
      ],
      assistiveDevices: [
        'Wheelchairs available',
        'Hearing loops in waiting areas',
        'Service animal friendly',
      ],
      additionalInfo: 'Staff trained in disability awareness',
      lastUpdated: new Date(),
    };

    res.json({
      success: true,
      data: accessibilityInfo,
    });
  } catch (error) {
    console.error('Get accessibility info error:', error);
    res.status(500).json({
      success: false,
      message: 'Error getting accessibility information',
      error: error.message,
    });
  }
};
