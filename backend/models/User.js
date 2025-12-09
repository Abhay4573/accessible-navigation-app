const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide a name'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Please provide an email'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, 'Please provide a password'],
      minlength: 6,
      select: false,
    },
    disabilities: {
      type: [String],
      enum: ['visual', 'mobility', 'hearing', 'cognitive', 'other'],
      default: [],
    },
    preferences: {
      voiceNavigation: {
        type: Boolean,
        default: false,
      },
      avoidStairs: {
        type: Boolean,
        default: false,
      },
      avoidEscalators: {
        type: Boolean,
        default: false,
      },
      preferRamps: {
        type: Boolean,
        default: false,
      },
      highContrast: {
        type: Boolean,
        default: false,
      },
      largeFontSize: {
        type: Boolean,
        default: false,
      },
      speechRate: {
        type: Number,
        default: 0.5,
        min: 0.1,
        max: 2.0,
      },
    },
    savedLocations: [
      {
        name: String,
        address: String,
        coordinates: {
          latitude: Number,
          longitude: Number,
        },
        type: {
          type: String,
          enum: ['home', 'work', 'favorite', 'other'],
        },
      },
    ],
    navigationHistory: [
      {
        origin: {
          address: String,
          coordinates: {
            latitude: Number,
            longitude: Number,
          },
        },
        destination: {
          address: String,
          coordinates: {
            latitude: Number,
            longitude: Number,
          },
        },
        mode: {
          type: String,
          enum: ['walking', 'wheelchair', 'driving'],
        },
        distance: String,
        duration: String,
        timestamp: {
          type: Date,
          default: Date.now,
        },
      },
    ],
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes for better query performance
userSchema.index({ email: 1 });

const User = mongoose.model('User', userSchema);

module.exports = User;
