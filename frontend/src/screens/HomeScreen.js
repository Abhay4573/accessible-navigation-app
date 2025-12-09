import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import LocationAutocomplete from '../components/LocationAutocomplete';
import { saveToHistory } from '../utils/historyUtils';
import './HomeScreen.css';

function HomeScreen({ settings }) {
  const [destination, setDestination] = useState('');
  const [startLocation, setStartLocation] = useState('');
  const [currentCoords, setCurrentCoords] = useState(null);
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    
    if (!destination.trim()) {
      alert('Please enter a destination');
      return;
    }

    // Get current location if not set
    if (!startLocation && !currentCoords) {
      getCurrentLocationAndNavigate();
    } else {
      navigateToMap();
    }
  };

  const getCurrentLocationAndNavigate = () => {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const coords = {
            lat: position.coords.latitude,
            lon: position.coords.longitude
          };
          setCurrentCoords(coords);
          
          if (settings.voiceNavigation) {
            speak('Location detected. Finding route...');
          }
          
          // Navigate with coordinates
          navigate('/map', { 
            state: { 
              destination: destination,
              startLocation: startLocation || `${coords.lat}, ${coords.lon}`,
              startCoords: coords,
              mode: settings.navigationMode 
            } 
          });
        },
        (error) => {
          console.error('Geolocation error:', error);
          // Use default location if geolocation fails
          const defaultCoords = { lat: 26.9124, lon: 75.7873 }; // Jaipur
          navigate('/map', { 
            state: { 
              destination: destination,
              startLocation: startLocation || 'Jaipur, Rajasthan',
              startCoords: defaultCoords,
              mode: settings.navigationMode 
            } 
          });
        }
      );
    } else {
      // Fallback if geolocation not supported
      const defaultCoords = { lat: 26.9124, lon: 75.7873 };
      navigate('/map', { 
        state: { 
          destination: destination,
          startLocation: startLocation || 'Jaipur, Rajasthan',
          startCoords: defaultCoords,
          mode: settings.navigationMode 
        } 
      });
    }
  };

  const navigateToMap = () => {
    if (settings.voiceNavigation) {
      speak(`Searching for route to ${destination}`);
    }
    
    // Save to history
    saveToHistory({
      type: 'search',
      destination: destination,
      startLocation: startLocation || 'Current Location',
      mode: settings.navigationMode
    });
    
    navigate('/map', { 
      state: { 
        destination: destination,
        startLocation: startLocation,
        startCoords: currentCoords,
        mode: settings.navigationMode 
      } 
    });
  };

  const speak = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9;
      utterance.pitch = 1;
      window.speechSynthesis.speak(utterance);
    }
  };

  const getCurrentLocation = () => {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setCurrentCoords({ lat: latitude, lon: longitude });
          setStartLocation(`${latitude.toFixed(4)}, ${longitude.toFixed(4)}`);
          if (settings.voiceNavigation) {
            speak('Current location detected');
          }
        },
        (error) => {
          console.error('Geolocation error:', error);
          alert('Unable to get your location. Please enter it manually or check location permissions.');
        }
      );
    } else {
      alert('Geolocation is not supported by your browser.');
    }
  };

  return (
    <div className="home-screen">
      <section className="welcome-section" aria-labelledby="welcome-heading">
        <h2 id="welcome-heading">Welcome to Accessible Navigator</h2>
        <p className="subtitle">
          Navigate your world with confidence. Get accessible, personalized routes designed for your needs.
        </p>
      </section>

      <section className="search-section" aria-labelledby="search-heading">
        <h3 id="search-heading" className="sr-only">Search for your destination</h3>
        <form onSubmit={handleSearch} className="search-form">
          <div className="form-group">
            <label htmlFor="start-location">Starting Location</label>
            <div className="location-input-group">
              <LocationAutocomplete
                id="start-location"
                value={startLocation}
                onChange={setStartLocation}
                placeholder="Enter starting location or use current"
                label=""
              />
              <button
                type="button"
                onClick={getCurrentLocation}
                className="location-btn"
                aria-label="Use current location"
              >
                📍 Current Location
              </button>
            </div>
          </div>

          <div className="form-group">
            <LocationAutocomplete
              id="destination"
              value={destination}
              onChange={setDestination}
              placeholder="Enter destination (e.g., City Hospital, Central Park)"
              label="Where do you want to go?"
              required={true}
            />
          </div>

          <div className="form-group">
            <label htmlFor="nav-mode">Navigation Mode</label>
            <select
              id="nav-mode"
              value={settings.navigationMode}
              disabled
              aria-label="Navigation mode"
            >
              <option value="walking">Walking</option>
              <option value="driving">Driving</option>
              <option value="wheelchair">Wheelchair Accessible</option>
            </select>
            <small>Change mode in Settings</small>
          </div>

          <button type="submit" className="search-btn" aria-label="Search for route">
            🔍 Find Accessible Route
          </button>
        </form>
      </section>

      <section className="features-section" aria-labelledby="features-heading">
        <h3 id="features-heading">Key Features</h3>
        <div className="features-grid">
          <div className="feature-card">
            <span className="feature-icon" aria-hidden="true">🎤</span>
            <h4>Voice Navigation</h4>
            <p>Turn-by-turn voice guidance for hands-free navigation</p>
          </div>
          <div className="feature-card">
            <span className="feature-icon" aria-hidden="true">♿</span>
            <h4>Accessible Routes</h4>
            <p>Routes optimized for wheelchairs and mobility aids</p>
          </div>
          <div className="feature-card">
            <span className="feature-icon" aria-hidden="true">⚠️</span>
            <h4>Real-time Alerts</h4>
            <p>Get notified about obstacles and hazards ahead</p>
          </div>
          <div className="feature-card">
            <span className="feature-icon" aria-hidden="true">🏢</span>
            <h4>Indoor Navigation</h4>
            <p>Navigate inside buildings and large facilities</p>
          </div>
        </div>
      </section>

      <section className="quick-actions" aria-labelledby="quick-actions-heading">
        <h3 id="quick-actions-heading">Quick Actions</h3>
        <div className="action-buttons">
          <button 
            onClick={() => navigate('/map')}
            className="action-btn"
            aria-label="Explore map"
          >
            🗺️ Explore Map
          </button>
          <button 
            onClick={() => navigate('/settings')}
            className="action-btn"
            aria-label="Adjust settings"
          >
            ⚙️ Settings
          </button>
        </div>
      </section>
    </div>
  );
}

export default HomeScreen;
