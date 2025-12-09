import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './WelcomeScreen.css';

function WelcomeScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [showText, setShowText] = useState(false);
  const [showFeatures, setShowFeatures] = useState(false);
  const [particles, setParticles] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    // Generate particles
    const newParticles = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 3 + 2,
      delay: Math.random() * 2
    }));
    setParticles(newParticles);

    // Show text after brief delay
    setTimeout(() => setShowText(true), 500);
    
    // Show features
    setTimeout(() => setShowFeatures(true), 1500);

    // Progress bar animation
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 1;
      });
    }, 40); // 4 seconds total

    // Auto redirect after animation
    const redirectTimer = setTimeout(() => {
      handleSkip();
    }, 4500);

    return () => {
      clearInterval(progressInterval);
      clearTimeout(redirectTimer);
    };
  }, []);

  const handleSkip = () => {
    // Call onComplete callback if provided
    if (onComplete) {
      onComplete();
    }
    
    // Check if user is already logged in
    const savedUser = localStorage.getItem('accessibleNavUser');
    if (savedUser) {
      try {
        const userData = JSON.parse(savedUser);
        if (userData.loggedIn) {
          navigate('/');
          return;
        }
      } catch (error) {
        console.error('Error parsing user data:', error);
      }
    }
    navigate('/login');
  };

  return (
    <div className="welcome-screen" onClick={handleSkip} role="button" tabIndex="0" onKeyPress={(e) => e.key === 'Enter' && handleSkip()}>
      {/* Animated particles background */}
      <div className="particles-container">
        {particles.map(particle => (
          <div
            key={particle.id}
            className="particle"
            style={{
              left: `${particle.left}%`,
              top: `${particle.top}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              animationDuration: `${particle.duration}s`,
              animationDelay: `${particle.delay}s`
            }}
          />
        ))}
      </div>

      {/* Animated grid background */}
      <div className="grid-overlay"></div>

      {/* Pulsing energy rings */}
      <div className="energy-rings">
        <div className="energy-ring ring-1"></div>
        <div className="energy-ring ring-2"></div>
        <div className="energy-ring ring-3"></div>
      </div>

      {/* Main content */}
      <div className="welcome-content">
        {/* 3D Rotating Compass Logo */}
        <div className="compass-container">
          <div className="compass-3d">
            <div className="compass-face front">
              <span className="compass-icon">🧭</span>
            </div>
            <div className="compass-face back">
              <span className="compass-icon">🌐</span>
            </div>
          </div>
          <div className="compass-glow"></div>
        </div>

        {/* Animated welcome text */}
        {showText && (
          <div className="welcome-text">
            <h1 className="app-title">
              <span className="letter-animate" style={{ animationDelay: '0s' }}>A</span>
              <span className="letter-animate" style={{ animationDelay: '0.1s' }}>c</span>
              <span className="letter-animate" style={{ animationDelay: '0.2s' }}>c</span>
              <span className="letter-animate" style={{ animationDelay: '0.3s' }}>e</span>
              <span className="letter-animate" style={{ animationDelay: '0.4s' }}>s</span>
              <span className="letter-animate" style={{ animationDelay: '0.5s' }}>s</span>
              <span className="letter-animate" style={{ animationDelay: '0.6s' }}>i</span>
              <span className="letter-animate" style={{ animationDelay: '0.7s' }}>b</span>
              <span className="letter-animate" style={{ animationDelay: '0.8s' }}>l</span>
              <span className="letter-animate" style={{ animationDelay: '0.9s' }}>e</span>
              <span className="space"></span>
              <span className="letter-animate" style={{ animationDelay: '1s' }}>N</span>
              <span className="letter-animate" style={{ animationDelay: '1.1s' }}>a</span>
              <span className="letter-animate" style={{ animationDelay: '1.2s' }}>v</span>
              <span className="letter-animate" style={{ animationDelay: '1.3s' }}>i</span>
              <span className="letter-animate" style={{ animationDelay: '1.4s' }}>g</span>
              <span className="letter-animate" style={{ animationDelay: '1.5s' }}>a</span>
              <span className="letter-animate" style={{ animationDelay: '1.6s' }}>t</span>
              <span className="letter-animate" style={{ animationDelay: '1.7s' }}>o</span>
              <span className="letter-animate" style={{ animationDelay: '1.8s' }}>r</span>
            </h1>
            <p className="welcome-subtitle typewriter">
              Navigate Your World with Confidence
            </p>
          </div>
        )}

        {/* Floating feature bubbles */}
        {showFeatures && (
          <div className="floating-features">
            <div className="feature-bubble bubble-1">
              <span className="bubble-icon">♿</span>
              <span className="bubble-text">Accessible</span>
            </div>
            <div className="feature-bubble bubble-2">
              <span className="bubble-icon">🎤</span>
              <span className="bubble-text">Voice Guided</span>
            </div>
            <div className="feature-bubble bubble-3">
              <span className="bubble-icon">⚡</span>
              <span className="bubble-text">Real-time</span>
            </div>
            <div className="feature-bubble bubble-4">
              <span className="bubble-icon">🗺️</span>
              <span className="bubble-text">Smart Routes</span>
            </div>
          </div>
        )}

        {/* Progress bar */}
        <div className="progress-container">
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <p className="progress-text">{progress}%</p>
        </div>

        {/* Skip button */}
        <button className="skip-button" onClick={handleSkip} aria-label="Skip animation">
          Click anywhere to skip ⚡
        </button>
      </div>

      {/* Scanning lines effect */}
      <div className="scan-lines"></div>
      
      {/* Corner decorations */}
      <div className="corner-decoration top-left"></div>
      <div className="corner-decoration top-right"></div>
      <div className="corner-decoration bottom-left"></div>
      <div className="corner-decoration bottom-right"></div>

      {/* Holographic overlay */}
      <div className="holographic-overlay"></div>
    </div>
  );
}

export default WelcomeScreen;
