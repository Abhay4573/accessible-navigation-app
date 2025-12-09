import React from 'react';
import './SettingsScreen.css';

function SettingsScreen({ settings, updateSettings }) {
  const handleToggle = (setting) => {
    updateSettings({
      ...settings,
      [setting]: !settings[setting]
    });
  };

  const handleModeChange = (mode) => {
    updateSettings({
      ...settings,
      navigationMode: mode
    });
  };

  const testVoice = () => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(
        'Voice navigation is working correctly. This is a test message.'
      );
      utterance.rate = 0.9;
      utterance.pitch = 1;
      window.speechSynthesis.speak(utterance);
    } else {
      alert('Speech synthesis is not supported in your browser.');
    }
  };

  return (
    <div className="settings-screen">
      <h2>Settings</h2>
      <p className="settings-subtitle">
        Customize your navigation experience to meet your accessibility needs.
      </p>

      <div className="settings-sections">
        {/* Accessibility Settings */}
        <section className="settings-section" aria-labelledby="accessibility-heading">
          <h3 id="accessibility-heading">Accessibility Features</h3>
          
          <div className="setting-item">
            <div className="setting-info">
              <label htmlFor="voice-nav">
                <strong>Voice Navigation</strong>
              </label>
              <p>Enable turn-by-turn voice guidance for hands-free navigation</p>
            </div>
            <button
              id="voice-nav"
              className={`toggle-btn ${settings.voiceNavigation ? 'active' : ''}`}
              onClick={() => handleToggle('voiceNavigation')}
              aria-pressed={settings.voiceNavigation}
              aria-label="Toggle voice navigation"
            >
              {settings.voiceNavigation ? 'ON' : 'OFF'}
            </button>
          </div>

          {settings.voiceNavigation && (
            <button onClick={testVoice} className="test-voice-btn">
              🔊 Test Voice
            </button>
          )}

          <div className="setting-item">
            <div className="setting-info">
              <label htmlFor="high-contrast">
                <strong>High Contrast Mode</strong>
              </label>
              <p>Switch to high contrast colors for better visibility</p>
            </div>
            <button
              id="high-contrast"
              className={`toggle-btn ${settings.highContrast ? 'active' : ''}`}
              onClick={() => handleToggle('highContrast')}
              aria-pressed={settings.highContrast}
              aria-label="Toggle high contrast mode"
            >
              {settings.highContrast ? 'ON' : 'OFF'}
            </button>
          </div>

          <div className="setting-item">
            <div className="setting-info">
              <label htmlFor="large-text">
                <strong>Large Text</strong>
              </label>
              <p>Increase font size throughout the app</p>
            </div>
            <button
              id="large-text"
              className={`toggle-btn ${settings.largeText ? 'active' : ''}`}
              onClick={() => handleToggle('largeText')}
              aria-pressed={settings.largeText}
              aria-label="Toggle large text"
            >
              {settings.largeText ? 'ON' : 'OFF'}
            </button>
          </div>
        </section>

        {/* Navigation Settings */}
        <section className="settings-section" aria-labelledby="navigation-heading">
          <h3 id="navigation-heading">Navigation Preferences</h3>
          
          <div className="setting-item-full">
            <label htmlFor="nav-mode">
              <strong>Default Navigation Mode</strong>
            </label>
            <p>Choose your preferred method of travel</p>
            
            <div className="mode-buttons" role="group" aria-label="Navigation mode selection">
              <button
                className={`mode-btn ${settings.navigationMode === 'walking' ? 'active' : ''}`}
                onClick={() => handleModeChange('walking')}
                aria-pressed={settings.navigationMode === 'walking'}
              >
                🚶 Walking
              </button>
              <button
                className={`mode-btn ${settings.navigationMode === 'driving' ? 'active' : ''}`}
                onClick={() => handleModeChange('driving')}
                aria-pressed={settings.navigationMode === 'driving'}
              >
                🚗 Driving
              </button>
              <button
                className={`mode-btn ${settings.navigationMode === 'wheelchair' ? 'active' : ''}`}
                onClick={() => handleModeChange('wheelchair')}
                aria-pressed={settings.navigationMode === 'wheelchair'}
              >
                ♿ Wheelchair
              </button>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section className="settings-section" aria-labelledby="about-heading">
          <h3 id="about-heading">About</h3>
          
          <div className="about-content">
            <div className="about-item">
              <strong>Version:</strong> 1.0.0
            </div>
            <div className="about-item">
              <strong>Purpose:</strong> Accessible Navigation for Everyone
            </div>
            <div className="about-item">
              <strong>Features:</strong>
              <ul>
                <li>Voice-guided navigation</li>
                <li>Wheelchair-accessible routes</li>
                <li>Real-time hazard alerts</li>
                <li>Indoor navigation support</li>
                <li>WCAG 2.1 AA compliant</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Help Section */}
        <section className="settings-section" aria-labelledby="help-heading">
          <h3 id="help-heading">Help & Support</h3>
          
          <div className="help-content">
            <p>
              <strong>Keyboard Navigation:</strong> Use Tab to move between elements, 
              Enter or Space to activate buttons, and arrow keys within the map.
            </p>
            <p>
              <strong>Screen Readers:</strong> This app is fully compatible with 
              screen readers like NVDA, JAWS, and VoiceOver.
            </p>
            <p>
              <strong>Need Help?</strong> Contact our support team for assistance 
              with accessibility features.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}

export default SettingsScreen;
