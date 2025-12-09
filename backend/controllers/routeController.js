const axios = require('axios');
const NodeCache = require('node-cache');

// Initialize cache (TTL: 1 hour)
const cache = new NodeCache({ stdTTL: 3600 });

/**
 * Plan an accessible route
 * @route   POST /api/routes/plan
 */
exports.planRoute = async (req, res) => {
  try {
    const { origin, destination, mode, preferences } = req.body;

    // Validate input
    if (!origin || !destination) {
      return res.status(400).json({
        success: false,
        message: 'Origin and destination are required',
      });
    }

    // Check cache
    const cacheKey = `route_${JSON.stringify({ origin, destination, mode })}`;
    const cachedRoute = cache.get(cacheKey);
    
    if (cachedRoute) {
      return res.json({
        success: true,
        data: cachedRoute,
        cached: true,
      });
    }

    // In production, integrate with Google Maps Directions API
    // For now, return mock data
    const route = {
      coordinates: [
        origin,
        {
          latitude: origin.latitude + 0.005,
          longitude: origin.longitude + 0.005,
        },
        {
          latitude: origin.latitude + 0.01,
          longitude: origin.longitude + 0.008,
        },
        destination,
      ],
      instructions: [
        'Start at your current location',
        'Head north on Main Street for 500m',
        'Turn right onto Oak Avenue',
        'Continue for 300m',
        'Turn left onto Elm Street',
        'Arrive at destination on your right',
      ],
      distance: '2.5 km',
      duration: '15 minutes',
      accessibilityFeatures: {
        hasRamps: true,
        hasElevators: true,
        avoidStairs: preferences?.avoidStairs || false,
        wheelchairAccessible: mode === 'wheelchair',
      },
      alerts: [],
    };

    // Cache the result
    cache.set(cacheKey, route);

    res.json({
      success: true,
      data: route,
    });
  } catch (error) {
    console.error('Route planning error:', error);
    res.status(500).json({
      success: false,
      message: 'Error planning route',
      error: error.message,
    });
  }
};

/**
 * Get alternative routes
 * @route   POST /api/routes/alternatives
 */
exports.getRouteAlternatives = async (req, res) => {
  try {
    const { origin, destination, mode } = req.body;

    const alternatives = [
      {
        id: 1,
        name: 'Fastest Route',
        distance: '2.3 km',
        duration: '12 minutes',
        accessibilityScore: 85,
        hasStairs: false,
      },
      {
        id: 2,
        name: 'Most Accessible Route',
        distance: '2.8 km',
        duration: '18 minutes',
        accessibilityScore: 95,
        hasStairs: false,
      },
      {
        id: 3,
        name: 'Scenic Route',
        distance: '3.2 km',
        duration: '20 minutes',
        accessibilityScore: 80,
        hasStairs: true,
      },
    ];

    res.json({
      success: true,
      data: alternatives,
    });
  } catch (error) {
    console.error('Error getting alternatives:', error);
    res.status(500).json({
      success: false,
      message: 'Error getting alternative routes',
      error: error.message,
    });
  }
};

/**
 * Optimize route for accessibility
 * @route   POST /api/routes/optimize
 */
exports.optimizeRoute = async (req, res) => {
  try {
    const { route, preferences } = req.body;

    // Apply ML-based optimization here
    // For now, return optimized mock data
    const optimizedRoute = {
      ...route,
      optimized: true,
      improvementScore: 15,
      changes: [
        'Rerouted to avoid steep incline',
        'Added step-free access point',
        'Included accessible restroom location',
      ],
    };

    res.json({
      success: true,
      data: optimizedRoute,
    });
  } catch (error) {
    console.error('Route optimization error:', error);
    res.status(500).json({
      success: false,
      message: 'Error optimizing route',
      error: error.message,
    });
  }
};

/**
 * Get indoor navigation route
 * @route   POST /api/routes/indoor
 */
exports.getIndoorRoute = async (req, res) => {
  try {
    const { building, from, to } = req.body;

    const indoorRoute = {
      building: building,
      floor: 2,
      instructions: [
        'Enter main entrance',
        'Take elevator to 2nd floor',
        'Turn left after exiting elevator',
        'Walk 50 meters down the corridor',
        'Destination on your right',
      ],
      accessibilityFeatures: {
        elevatorAvailable: true,
        rampAvailable: true,
        automaticDoors: true,
        accessibleRestrooms: true,
      },
      estimatedTime: '5 minutes',
    };

    res.json({
      success: true,
      data: indoorRoute,
    });
  } catch (error) {
    console.error('Indoor navigation error:', error);
    res.status(500).json({
      success: false,
      message: 'Error getting indoor route',
      error: error.message,
    });
  }
};
