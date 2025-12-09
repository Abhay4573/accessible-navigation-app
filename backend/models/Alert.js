const mongoose = require('mongoose');

const alertSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      enum: ['construction', 'road_closure', 'hazard', 'accessibility', 'weather', 'other'],
      required: true,
    },
    severity: {
      type: String,
      enum: ['low', 'medium', 'high', 'critical'],
      default: 'medium',
    },
    location: {
      address: String,
      coordinates: {
        latitude: {
          type: Number,
          required: true,
        },
        longitude: {
          type: Number,
          required: true,
        },
      },
    },
    radius: {
      type: Number,
      default: 500, // meters
    },
    startTime: {
      type: Date,
      default: Date.now,
    },
    endTime: {
      type: Date,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    affectedModes: {
      type: [String],
      enum: ['walking', 'wheelchair', 'driving', 'all'],
      default: ['all'],
    },
    reportedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  {
    timestamps: true,
  }
);

// Geospatial index for location-based queries
alertSchema.index({ 'location.coordinates': '2dsphere' });
alertSchema.index({ isActive: 1 });
alertSchema.index({ type: 1 });

const Alert = mongoose.model('Alert', alertSchema);

module.exports = Alert;
