// AI-powered Accessibility Scoring System
export const calculateAccessibilityScore = (location) => {
  // Simulated AI scoring based on multiple factors
  const factors = {
    rampAvailability: Math.random() * 30,
    elevatorAccess: Math.random() * 25,
    pathWidth: Math.random() * 15,
    surfaceQuality: Math.random() * 15,
    lighting: Math.random() * 10,
    signage: Math.random() * 5
  };
  
  const totalScore = Object.values(factors).reduce((a, b) => a + b, 0);
  
  return {
    score: Math.min(100, Math.round(totalScore)),
    rating: totalScore >= 80 ? 'Excellent' : totalScore >= 60 ? 'Good' : totalScore >= 40 ? 'Fair' : 'Poor',
    factors: factors,
    recommendations: generateRecommendations(factors)
  };
};

const generateRecommendations = (factors) => {
  const recommendations = [];
  if (factors.rampAvailability < 20) recommendations.push('Limited ramp access - consider alternative routes');
  if (factors.elevatorAccess < 15) recommendations.push('Few elevators available');
  if (factors.pathWidth < 8) recommendations.push('Narrow pathways - wheelchair users may face difficulty');
  if (factors.surfaceQuality < 8) recommendations.push('Uneven surfaces reported');
  if (factors.lighting < 5) recommendations.push('Poor lighting - caution advised at night');
  return recommendations;
};

// Calculate route difficulty for wheelchair users
export const calculateRouteDifficulty = (route) => {
  const slopeData = route.slopes || [];
  const terrainData = route.terrain || 'paved';
  
  let difficulty = 0;
  
  // Analyze slopes
  slopeData.forEach(slope => {
    if (slope > 5) difficulty += 20;
    else if (slope > 3) difficulty += 10;
    else if (slope > 1) difficulty += 5;
  });
  
  // Terrain difficulty
  const terrainDifficulty = {
    'paved': 0,
    'cobblestone': 15,
    'gravel': 20,
    'grass': 25,
    'rough': 30
  };
  difficulty += terrainDifficulty[terrainData] || 0;
  
  return {
    level: difficulty < 20 ? 'Easy' : difficulty < 40 ? 'Moderate' : difficulty < 60 ? 'Challenging' : 'Difficult',
    score: Math.min(100, difficulty),
    warnings: difficulty > 40 ? ['This route may be challenging for some wheelchair users'] : []
  };
};

// Crowd density simulation
export const getCrowdDensity = (location, time = new Date()) => {
  const hour = time.getHours();
  const day = time.getDay();
  
  // Simulate crowd patterns
  let baseDensity = Math.random() * 50;
  
  // Rush hours
  if ((hour >= 7 && hour <= 9) || (hour >= 17 && hour <= 19)) {
    baseDensity += 30;
  }
  
  // Lunch time
  if (hour >= 12 && hour <= 14) {
    baseDensity += 20;
  }
  
  // Weekends
  if (day === 0 || day === 6) {
    baseDensity += 15;
  }
  
  const density = Math.min(100, Math.round(baseDensity));
  
  return {
    percentage: density,
    level: density < 30 ? 'Low' : density < 60 ? 'Moderate' : density < 80 ? 'High' : 'Very High',
    color: density < 30 ? '#00ff88' : density < 60 ? '#ffc107' : density < 80 ? '#ff9800' : '#ff4444',
    waitTime: Math.round(density / 10) + ' min',
    recommendation: density > 70 ? 'Consider alternative route or time' : 'Good time to visit'
  };
};

// Safety scoring based on time and location
export const calculateSafetyScore = (location, time = new Date()) => {
  const hour = time.getHours();
  let safety = 80;
  
  // Night time penalty
  if (hour < 6 || hour > 22) {
    safety -= 20;
  }
  
  // Evening caution
  if (hour >= 20 && hour <= 22) {
    safety -= 10;
  }
  
  // Simulate location-based factors
  const locationFactor = Math.random() * 20;
  safety = Math.max(0, Math.min(100, safety + locationFactor - 10));
  
  return {
    score: Math.round(safety),
    level: safety >= 80 ? 'Safe' : safety >= 60 ? 'Caution' : safety >= 40 ? 'Alert' : 'Unsafe',
    alerts: safety < 60 ? ['Area may be isolated at this time', 'Consider traveling with someone'] : [],
    color: safety >= 80 ? '#00ff88' : safety >= 60 ? '#ffc107' : '#ff4444'
  };
};

// Generate haptic vibration patterns for navigation
export const generateVibrationPattern = (direction) => {
  if (!navigator.vibrate) return null;
  
  const patterns = {
    'straight': [100],
    'slight_left': [50, 100, 50],
    'left': [50, 100, 50, 100, 50],
    'sharp_left': [50, 50, 50, 50, 50, 50, 50],
    'slight_right': [100, 50, 100],
    'right': [100, 50, 100, 50, 100],
    'sharp_right': [100, 50, 100, 50, 100, 50, 100],
    'uturn': [200, 100, 200, 100, 200],
    'arrived': [500, 200, 500]
  };
  
  return patterns[direction] || patterns['straight'];
};

// Indoor positioning simulation (BLE + WiFi + QR)
export const getIndoorPosition = async () => {
  // Simulate indoor positioning
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        floor: Math.floor(Math.random() * 5) + 1,
        zone: ['A', 'B', 'C', 'D'][Math.floor(Math.random() * 4)],
        accuracy: Math.round(Math.random() * 5 + 2) + 'm',
        method: ['BLE', 'WiFi', 'QR'][Math.floor(Math.random() * 3)],
        nearestLandmark: 'Elevator ' + String.fromCharCode(65 + Math.floor(Math.random() * 3)),
        coordinates: {
          x: Math.random() * 100,
          y: Math.random() * 100
        }
      });
    }, 500);
  });
};

// Social accessibility reports
export class AccessibilityReportSystem {
  constructor() {
    this.reports = this.loadReports();
  }
  
  loadReports() {
    const stored = localStorage.getItem('accessibility_reports');
    return stored ? JSON.parse(stored) : [];
  }
  
  saveReports() {
    localStorage.setItem('accessibility_reports', JSON.stringify(this.reports));
  }
  
  submitReport(report) {
    const newReport = {
      id: Date.now(),
      timestamp: new Date().toISOString(),
      type: report.type, // 'broken_elevator', 'blocked_ramp', 'wet_floor', 'crowded', etc.
      location: report.location,
      severity: report.severity, // 'low', 'medium', 'high', 'critical'
      description: report.description,
      verified: false,
      upvotes: 0,
      status: 'active' // 'active', 'resolved', 'verified'
    };
    
    this.reports.unshift(newReport);
    this.saveReports();
    return newReport;
  }
  
  getRecentReports(location, radius = 5) {
    // Filter reports by location proximity and recency
    const now = Date.now();
    const oneDayAgo = now - (24 * 60 * 60 * 1000);
    
    return this.reports.filter(report => {
      const reportTime = new Date(report.timestamp).getTime();
      return reportTime > oneDayAgo && report.status === 'active';
    }).slice(0, 10);
  }
  
  upvoteReport(reportId) {
    const report = this.reports.find(r => r.id === reportId);
    if (report) {
      report.upvotes++;
      if (report.upvotes >= 3) report.verified = true;
      this.saveReports();
    }
  }
  
  resolveReport(reportId) {
    const report = this.reports.find(r => r.id === reportId);
    if (report) {
      report.status = 'resolved';
      this.saveReports();
    }
  }
}

// SOS Beacon system
export class SOSBeacon {
  constructor() {
    this.isActive = false;
    this.guardians = this.loadGuardians();
  }
  
  loadGuardians() {
    const stored = localStorage.getItem('sos_guardians');
    return stored ? JSON.parse(stored) : [];
  }
  
  saveGuardians() {
    localStorage.setItem('sos_guardians', JSON.stringify(this.guardians));
  }
  
  addGuardian(guardian) {
    this.guardians.push({
      id: Date.now(),
      name: guardian.name,
      phone: guardian.phone,
      email: guardian.email,
      relationship: guardian.relationship
    });
    this.saveGuardians();
  }
  
  async activateSOS(location, message = 'I need help!') {
    this.isActive = true;
    
    // Simulate sending alerts
    const alerts = this.guardians.map(guardian => ({
      to: guardian,
      location: location,
      message: message,
      timestamp: new Date().toISOString(),
      status: 'sent'
    }));
    
    // In production, this would send real SMS/email/push notifications
    console.log('SOS Activated:', alerts);
    
    return {
      success: true,
      alertsSent: alerts.length,
      message: `Emergency alerts sent to ${alerts.length} guardian(s)`
    };
  }
  
  deactivateSOS() {
    this.isActive = false;
    return { success: true, message: 'SOS deactivated' };
  }
}

export default {
  calculateAccessibilityScore,
  calculateRouteDifficulty,
  getCrowdDensity,
  calculateSafetyScore,
  generateVibrationPattern,
  getIndoorPosition,
  AccessibilityReportSystem,
  SOSBeacon
};
