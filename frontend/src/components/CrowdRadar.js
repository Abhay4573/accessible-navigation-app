import React, { useState, useEffect } from 'react';
import { getCrowdDensity } from '../utils/accessibilityAI';
import './CrowdRadar.css';

function CrowdRadar({ location, className = '' }) {
  const [crowdData, setCrowdData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCrowdData = () => {
      const data = getCrowdDensity(location);
      setCrowdData(data);
      setLoading(false);
    };

    fetchCrowdData();
    const interval = setInterval(fetchCrowdData, 30000); // Update every 30 seconds

    return () => clearInterval(interval);
  }, [location]);

  if (loading) {
    return (
      <div className={`crowd-radar loading ${className}`}>
        <div className="radar-spinner"></div>
        <p>Scanning crowd density...</p>
      </div>
    );
  }

  return (
    <div className={`crowd-radar ${className}`}>
      <div className="radar-header">
        <h3>👥 Crowd Density Radar</h3>
        <span className="live-indicator">● LIVE</span>
      </div>

      <div className="crowd-visual">
        <svg viewBox="0 0 200 200" className="radar-svg">
          {/* Radar circles */}
          <circle cx="100" cy="100" r="80" className="radar-ring" />
          <circle cx="100" cy="100" r="60" className="radar-ring" />
          <circle cx="100" cy="100" r="40" className="radar-ring" />
          <circle cx="100" cy="100" r="20" className="radar-ring" />
          
          {/* Radar sweep */}
          <line 
            x1="100" 
            y1="100" 
            x2="100" 
            y2="20" 
            className="radar-sweep"
            style={{ '--rotation': '0deg' }}
          />
          
          {/* Density indicator */}
          <circle 
            cx="100" 
            cy="100" 
            r={15 + (crowdData.percentage * 0.5)} 
            fill={crowdData.color}
            opacity="0.7"
            className="density-blob"
          />
        </svg>

        <div className="density-meter">
          <div 
            className="density-fill"
            style={{ 
              width: `${crowdData.percentage}%`,
              backgroundColor: crowdData.color
            }}
          ></div>
        </div>
      </div>

      <div className="crowd-stats">
        <div className="stat-item">
          <span className="stat-label">Density Level</span>
          <span 
            className="stat-value"
            style={{ color: crowdData.color }}
          >
            {crowdData.level}
          </span>
        </div>

        <div className="stat-item">
          <span className="stat-label">Congestion</span>
          <span className="stat-value">{crowdData.percentage}%</span>
        </div>

        <div className="stat-item">
          <span className="stat-label">Wait Time</span>
          <span className="stat-value">{crowdData.waitTime}</span>
        </div>
      </div>

      <div className="crowd-recommendation">
        <span className="recommendation-icon">💡</span>
        <p>{crowdData.recommendation}</p>
      </div>

      {/* Heatmap legend */}
      <div className="heatmap-legend">
        <span className="legend-title">Crowd Level:</span>
        <div className="legend-items">
          <div className="legend-item">
            <div className="legend-color" style={{ backgroundColor: '#00ff88' }}></div>
            <span>Low</span>
          </div>
          <div className="legend-item">
            <div className="legend-color" style={{ backgroundColor: '#ffc107' }}></div>
            <span>Moderate</span>
          </div>
          <div className="legend-item">
            <div className="legend-color" style={{ backgroundColor: '#ff9800' }}></div>
            <span>High</span>
          </div>
          <div className="legend-item">
            <div className="legend-color" style={{ backgroundColor: '#ff4444' }}></div>
            <span>Very High</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CrowdRadar;
