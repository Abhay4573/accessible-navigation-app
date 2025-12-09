import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './RouteDetailsScreen.css';

function RouteDetailsScreen({ settings }) {
  const location = useLocation();
  const navigate = useNavigate();
  const routeData = location.state || {};

  const sampleRoute = {
    origin: routeData.origin || 'Current Location',
    destination: routeData.destination || 'Destination',
    distance: '2.5 km',
    duration: '15 minutes',
    mode: settings.navigationMode,
    steps: [
      { instruction: 'Head north on Current Street', distance: '200 m', duration: '2 min' },
      { instruction: 'Turn right onto Main Avenue', distance: '500 m', duration: '5 min' },
      { instruction: 'Continue straight for 1.2 km', distance: '1.2 km', duration: '10 min' },
      { instruction: 'Turn left at accessible ramp', distance: '300 m', duration: '3 min' },
      { instruction: 'Destination will be on your right', distance: '100 m', duration: '1 min' }
    ],
    accessibilityFeatures: [
      'Wheelchair accessible ramps at all intersections',
      'Smooth sidewalks throughout route',
      'Well-lit pathway (suitable for evening travel)',
      'Pedestrian crossings with audio signals',
      'Accessible restrooms available midway'
    ],
    alerts: [
      'Minor construction on Main Avenue (right lane)',
      'Heavy pedestrian traffic expected between 12-2 PM',
      'Elevator available at destination building entrance'
    ]
  };

  const speak = (text) => {
    if ('speechSynthesis' in window && settings.voiceNavigation) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  const readFullRoute = () => {
    const fullText = `Route from ${sampleRoute.origin} to ${sampleRoute.destination}. 
      Total distance: ${sampleRoute.distance}. Estimated duration: ${sampleRoute.duration}. 
      ${sampleRoute.steps.length} steps. ${sampleRoute.steps.map((step, i) => 
        `Step ${i + 1}: ${step.instruction}`).join('. ')}`;
    speak(fullText);
  };

  return (
    <div className="route-details-screen">
      <div className="details-header">
        <button 
          onClick={() => navigate(-1)} 
          className="back-btn"
          aria-label="Go back to previous page"
        >
          ← Back
        </button>
        <h2>Route Details</h2>
        {settings.voiceNavigation && (
          <button 
            onClick={readFullRoute} 
            className="read-route-btn"
            aria-label="Read full route aloud"
          >
            🔊 Read Route
          </button>
        )}
      </div>

      <div className="route-summary-card">
        <div className="summary-row">
          <div className="summary-item">
            <span className="summary-label">From:</span>
            <span className="summary-value">{sampleRoute.origin}</span>
          </div>
          <div className="summary-item">
            <span className="summary-label">To:</span>
            <span className="summary-value">{sampleRoute.destination}</span>
          </div>
        </div>
        <div className="summary-row">
          <div className="summary-item">
            <span className="summary-label">Distance:</span>
            <span className="summary-value">{sampleRoute.distance}</span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Duration:</span>
            <span className="summary-value">{sampleRoute.duration}</span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Mode:</span>
            <span className="summary-value">{sampleRoute.mode}</span>
          </div>
        </div>
      </div>

      <div className="details-sections">
        <section className="details-section" aria-labelledby="directions-heading">
          <h3 id="directions-heading">Turn-by-Turn Directions</h3>
          <ol className="directions-list">
            {sampleRoute.steps.map((step, index) => (
              <li key={index} className="direction-item">
                <div className="direction-number">{index + 1}</div>
                <div className="direction-content">
                  <p className="direction-instruction">{step.instruction}</p>
                  <div className="direction-meta">
                    <span>{step.distance}</span>
                    <span>•</span>
                    <span>{step.duration}</span>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="details-section" aria-labelledby="accessibility-heading">
          <h3 id="accessibility-heading">♿ Accessibility Features</h3>
          <ul className="features-list">
            {sampleRoute.accessibilityFeatures.map((feature, index) => (
              <li key={index} className="feature-item">
                <span className="check-icon">✓</span>
                {feature}
              </li>
            ))}
          </ul>
        </section>

        <section className="details-section alerts-section" aria-labelledby="alerts-heading">
          <h3 id="alerts-heading">⚠️ Important Alerts</h3>
          <ul className="alerts-list">
            {sampleRoute.alerts.map((alert, index) => (
              <li key={index} className="alert-item">
                {alert}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="action-buttons">
        <button 
          onClick={() => navigate('/map', { state: routeData })}
          className="primary-action-btn"
          aria-label="Start navigation"
        >
          Start Navigation
        </button>
        <button 
          onClick={() => navigate('/')}
          className="secondary-action-btn"
          aria-label="Search for a different route"
        >
          New Search
        </button>
      </div>
    </div>
  );
}

export default RouteDetailsScreen;
