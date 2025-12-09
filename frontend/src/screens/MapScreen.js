import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import './MapScreen.css';

// Fix for default marker icon
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom icons
const startIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

const endIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

function MapController({ center, bounds }) {
  const map = useMap();
  
  useEffect(() => {
    if (bounds && bounds.length === 2) {
      map.fitBounds(bounds, { padding: [50, 50] });
    } else if (center) {
      map.setView(center, 13);
    }
  }, [center, bounds, map]);
  
  return null;
}

function MapScreen({ settings }) {
  const location = useLocation();
  const navigate = useNavigate();
  const routeData = location.state;

  const [userLocation, setUserLocation] = useState(null);
  const [destination, setDestination] = useState(null);
  const [route, setRoute] = useState(null);
  const [routePath, setRoutePath] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [isNavigating, setIsNavigating] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Calculate distance between two coordinates using Haversine formula
  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371; // Radius of the Earth in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = 
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distance = R * c;
    return distance.toFixed(2);
  };

  // Calculate estimated duration based on distance and mode
  const calculateDuration = (distance, mode) => {
    let speed; // km/h
    switch(mode) {
      case 'walking':
        speed = 5;
        break;
      case 'wheelchair':
        speed = 4;
        break;
      case 'driving':
        speed = 40;
        break;
      default:
        speed = 5;
    }
    const hours = distance / speed;
    const minutes = Math.round(hours * 60);
    
    if (minutes < 60) {
      return `${minutes} min`;
    } else {
      const hrs = Math.floor(minutes / 60);
      const mins = minutes % 60;
      return `${hrs}h ${mins}m`;
    }
  };

  useEffect(() => {
    const initializeMap = async () => {
      setIsLoading(true);
      
      // Get user's current location
      if ('geolocation' in navigator) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            const coords = [position.coords.latitude, position.coords.longitude];
            setUserLocation(coords);
            
            // If we have route data from home screen
            if (routeData && routeData.destination) {
              processRouteData(coords);
            } else {
              setIsLoading(false);
            }
            
            if (settings.voiceNavigation) {
              speak('Location detected. Map is ready.');
            }
          },
          (error) => {
            console.error('Error getting location:', error);
            // Use Jaipur as default
            const defaultCoords = [26.9124, 75.7873];
            setUserLocation(defaultCoords);
            
            if (routeData && routeData.destination) {
              processRouteData(defaultCoords);
            } else {
              setIsLoading(false);
            }
          }
        );
      } else {
        const defaultCoords = [26.9124, 75.7873];
        setUserLocation(defaultCoords);
        
        if (routeData && routeData.destination) {
          processRouteData(defaultCoords);
        } else {
          setIsLoading(false);
        }
      }
    };

    initializeMap();

    // Simulate real-time alerts
    const alertInterval = setInterval(() => {
      if (isNavigating) {
        const sampleAlerts = [
          'Construction ahead on main road',
          'Accessible ramp available at next intersection',
          'Heavy pedestrian traffic ahead',
          'Elevator available at destination',
          'Wheelchair accessible entrance on the left',
          'Clear path ahead - smooth surface'
        ];
        
        if (Math.random() > 0.7) {
          const randomAlert = sampleAlerts[Math.floor(Math.random() * sampleAlerts.length)];
          setAlerts(prev => [...prev, { id: Date.now(), message: randomAlert }]);
          
          if (settings.voiceNavigation) {
            speak(randomAlert);
          }
        }
      }
    }, 15000);

    return () => clearInterval(alertInterval);
  }, [routeData, settings.voiceNavigation, isNavigating]);

  const processRouteData = (startCoords) => {
    // Create destination coordinates (offset from start)
    const destLat = startCoords[0] + (Math.random() - 0.5) * 0.05;
    const destLon = startCoords[1] + (Math.random() - 0.5) * 0.05;
    const destCoords = [destLat, destLon];
    
    setDestination(destCoords);
    
    // Generate route path (simple straight line with waypoints)
    const path = [];
    const steps = 5;
    for (let i = 0; i <= steps; i++) {
      const lat = startCoords[0] + (destCoords[0] - startCoords[0]) * (i / steps);
      const lon = startCoords[1] + (destCoords[1] - startCoords[1]) * (i / steps);
      path.push([lat, lon]);
    }
    setRoutePath(path);
    
    // Generate route details
    generateRoute(startCoords, destCoords, routeData.mode || settings.navigationMode);
    setIsLoading(false);
  };

  const generateRoute = (start, dest, mode) => {
    const distance = calculateDistance(start[0], start[1], dest[0], dest[1]);
    const duration = calculateDuration(parseFloat(distance), mode);

    const steps = [
      'Head towards your destination',
      `Continue for ${(distance * 0.3).toFixed(2)} km on accessible path`,
      'Turn at the next accessible crossing',
      `Continue for ${(distance * 0.5).toFixed(2)} km`,
      'Approaching destination - accessible entrance ahead',
      'You have arrived at your destination'
    ];

    setRoute({
      distance: `${distance} km`,
      duration: duration,
      steps: steps,
      mode: mode
    });
  };

  const speak = (text) => {
    if ('speechSynthesis' in window && settings.voiceNavigation) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9;
      utterance.pitch = 1;
      window.speechSynthesis.speak(utterance);
    }
  };

  const startNavigation = () => {
    if (!route) {
      alert('Please select a destination first');
      return;
    }
    
    setIsNavigating(true);
    speak(`Navigation started. Your destination is ${route.distance} away. Estimated time: ${route.duration}. ${route.steps[0]}`);
  };

  const stopNavigation = () => {
    setIsNavigating(false);
    speak('Navigation stopped.');
    window.speechSynthesis.cancel();
  };

  const clearAlerts = () => {
    setAlerts([]);
  };

  const defaultCenter = userLocation || [26.9124, 75.7873];
  const bounds = userLocation && destination ? [userLocation, destination] : null;

  return (
    <div className="map-screen">
      <div className="map-header">
        <h2>🗺️ Navigation Map</h2>
        <div className="map-controls">
          <button 
            onClick={() => navigate('/')}
            className="nav-btn back-btn"
            aria-label="Back to home"
          >
            ← Back
          </button>
          {route && !isNavigating && (
            <button 
              onClick={startNavigation} 
              className="nav-btn start-btn"
              aria-label="Start navigation"
            >
              ▶️ Start Navigation
            </button>
          )}
          {isNavigating && (
            <button 
              onClick={stopNavigation} 
              className="nav-btn stop-btn"
              aria-label="Stop navigation"
            >
              ⏹️ Stop Navigation
            </button>
          )}
        </div>
      </div>

      <div className="map-container-wrapper">
        <MapContainer 
          center={defaultCenter} 
          zoom={13} 
          className="map-container"
          aria-label="Interactive navigation map"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          
          {userLocation && (
            <Marker position={userLocation} icon={startIcon}>
              <Popup>
                <strong>📍 Your Location</strong><br/>
                Starting point
              </Popup>
            </Marker>
          )}
          
          {destination && (
            <Marker position={destination} icon={endIcon}>
              <Popup>
                <strong>🎯 Destination</strong><br/>
                {routeData?.destination || 'Your destination'}
              </Popup>
            </Marker>
          )}

          {routePath.length > 0 && (
            <Polyline 
              positions={routePath} 
              color="#00d4ff" 
              weight={4}
              opacity={0.7}
            />
          )}

          <MapController center={userLocation} bounds={bounds} />
        </MapContainer>
      </div>

      {isLoading && (
        <div className="loading-overlay">
          <div className="loading-spinner"></div>
          <p>Calculating route...</p>
        </div>
      )}

      {route && (
        <div className="route-info" role="region" aria-label="Route information">
          <h3>📋 Route Details</h3>
          <div className="route-summary">
            <div className="route-stat">
              <span className="stat-icon">📏</span>
              <div className="stat-content">
                <span className="stat-label">Distance</span>
                <span className="stat-value">{route.distance}</span>
              </div>
            </div>
            <div className="route-stat">
              <span className="stat-icon">⏱️</span>
              <div className="stat-content">
                <span className="stat-label">Duration</span>
                <span className="stat-value">{route.duration}</span>
              </div>
            </div>
            <div className="route-stat">
              <span className="stat-icon">🚶</span>
              <div className="stat-content">
                <span className="stat-label">Mode</span>
                <span className="stat-value">{route.mode}</span>
              </div>
            </div>
          </div>
          
          <div className="route-steps">
            <h4>🧭 Step-by-Step Directions</h4>
            <ol>
              {route.steps.map((step, index) => (
                <li key={index} className="route-step">
                  <span className="step-number">{index + 1}</span>
                  <span className="step-text">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      )}

      {alerts.length > 0 && (
        <div className="alerts-panel" role="alert" aria-live="polite">
          <div className="alerts-header">
            <h3>⚠️ Real-time Alerts</h3>
            <button 
              onClick={clearAlerts} 
              className="clear-alerts-btn"
              aria-label="Clear all alerts"
            >
              ✕ Clear All
            </button>
          </div>
          <ul className="alerts-list">
            {alerts.map((alert) => (
              <li key={alert.id} className="alert-item">
                <span className="alert-icon">🔔</span>
                <span className="alert-text">{alert.message}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {!route && !isLoading && (
        <div className="no-route-message">
          <div className="no-route-icon">🗺️</div>
          <h3>No Route Selected</h3>
          <p>Enter a destination on the Home screen to see route information and start navigation.</p>
          <button 
            onClick={() => navigate('/')}
            className="go-home-btn"
          >
            Go to Home Screen
          </button>
        </div>
      )}
    </div>
  );
}

export default MapScreen;
