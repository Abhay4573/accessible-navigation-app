import React, { useState, useEffect } from 'react';
import { calculateAccessibilityScore } from '../utils/accessibilityAI';
import './AccessibilityScore.css';

function AccessibilityScore({ location, className = '' }) {
  const [scoreData, setScoreData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchScore = () => {
      const data = calculateAccessibilityScore(location);
      setScoreData(data);
      setLoading(false);
    };

    fetchScore();
  }, [location]);

  if (loading) {
    return (
      <div className={`accessibility-score loading ${className}`}>
        <div className="score-spinner"></div>
        <p>Calculating AI accessibility score...</p>
      </div>
    );
  }

  const getScoreColor = (score) => {
    if (score >= 80) return '#00ff88';
    if (score >= 60) return '#ffc107';
    if (score >= 40) return '#ff9800';
    return '#ff4444';
  };

  const circumference = 2 * Math.PI * 70;
  const strokeDashoffset = circumference - (scoreData.score / 100) * circumference;

  return (
    <div className={`accessibility-score ${className}`}>
      <div className="score-header">
        <h3>🤖 AI Accessibility Score</h3>
        <span className="ai-badge">AI-Powered</span>
      </div>

      <div className="score-visual">
        <svg width="180" height="180" viewBox="0 0 180 180" className="score-circle">
          {/* Background circle */}
          <circle
            cx="90"
            cy="90"
            r="70"
            fill="none"
            stroke="rgba(0, 212, 255, 0.1)"
            strokeWidth="15"
          />
          {/* Progress circle */}
          <circle
            cx="90"
            cy="90"
            r="70"
            fill="none"
            stroke={getScoreColor(scoreData.score)}
            strokeWidth="15"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="score-progress"
            transform="rotate(-90 90 90)"
          />
        </svg>

        <div className="score-center">
          <div className="score-number" style={{ color: getScoreColor(scoreData.score) }}>
            {scoreData.score}
          </div>
          <div className="score-label">/ 100</div>
          <div className="score-rating">{scoreData.rating}</div>
        </div>
      </div>

      <div className="score-factors">
        <h4>Accessibility Factors</h4>
        {Object.entries(scoreData.factors).map(([key, value]) => (
          <div key={key} className="factor-item">
            <div className="factor-header">
              <span className="factor-name">
                {key.replace(/([A-Z])/g, ' $1').trim()}
              </span>
              <span className="factor-value">{Math.round(value)}%</span>
            </div>
            <div className="factor-bar">
              <div
                className="factor-progress"
                style={{
                  width: `${value}%`,
                  backgroundColor: value >= 20 ? '#00ff88' : value >= 15 ? '#ffc107' : '#ff4444'
                }}
              ></div>
            </div>
          </div>
        ))}
      </div>

      {scoreData.recommendations.length > 0 && (
        <div className="score-recommendations">
          <h4>⚠️ Recommendations</h4>
          <ul>
            {scoreData.recommendations.map((rec, index) => (
              <li key={index}>{rec}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="score-info">
        <span className="info-icon">ℹ️</span>
        <p>
          This AI-generated score analyzes multiple accessibility factors including ramps, 
          elevators, path width, surface quality, lighting, and signage.
        </p>
      </div>
    </div>
  );
}

export default AccessibilityScore;
