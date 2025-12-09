import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate, useLocation } from 'react-router-dom';
import HomeScreen from './screens/HomeScreen';
import MapScreen from './screens/MapScreen';
import SettingsScreen from './screens/SettingsScreen';
import RouteDetailsScreen from './screens/RouteDetailsScreen';
import LoginScreen from './screens/LoginScreen';
import WelcomeScreen from './screens/WelcomeScreen';
import HistoryScreen from './screens/HistoryScreen';
import ProfileScreen from './screens/ProfileScreen';
import './App.css';

// Protected Route Component
function ProtectedRoute({ children, isAuthenticated }) {
  const location = useLocation();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  
  return children;
}

// Main Layout Component
function MainLayout({ children, user, onLogout }) {
  const [showUserMenu, setShowUserMenu] = useState(false);

  const toggleUserMenu = () => {
    setShowUserMenu(!showUserMenu);
  };

  const closeUserMenu = () => {
    setShowUserMenu(false);
  };

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (showUserMenu && !event.target.closest('.user-menu-container')) {
        closeUserMenu();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showUserMenu]);

  return (
    <>
      <header className="app-header" role="banner">
        <nav aria-label="Main navigation">
          <div className="nav-container">
            <Link to="/" className="nav-logo" aria-label="Home">
              <h1>🧭 Accessible Navigator</h1>
            </Link>
            <ul className="nav-links">
              <li><Link to="/" aria-label="Go to home page">Home</Link></li>
              <li><Link to="/map" aria-label="Go to map view">Map</Link></li>
              <li><Link to="/history" aria-label="Go to history">History</Link></li>
              <li><Link to="/settings" aria-label="Go to settings">Settings</Link></li>
              {user && (
                <li className="user-menu-container">
                  <button 
                    className="user-button" 
                    onClick={toggleUserMenu}
                    aria-expanded={showUserMenu}
                    aria-haspopup="true"
                    aria-label="User menu"
                  >
                    <span className="user-avatar">👤</span>
                    <span className="user-name-text">{user.name}</span>
                    <span className={`dropdown-arrow ${showUserMenu ? 'open' : ''}`}>▼</span>
                  </button>
                  
                  {showUserMenu && (
                    <div className="user-dropdown" role="menu">
                      <div className="dropdown-header">
                        <div className="dropdown-avatar">👤</div>
                        <div className="dropdown-user-info">
                          <h3>{user.name}</h3>
                          <p>{user.email}</p>
                        </div>
                      </div>
                      
                      <div className="dropdown-divider"></div>
                      
                      <Link 
                        to="/profile" 
                        className="dropdown-item"
                        onClick={closeUserMenu}
                        role="menuitem"
                      >
                        <span className="dropdown-icon">👤</span>
                        <span>My Profile</span>
                      </Link>
                      
                      <Link 
                        to="/settings" 
                        className="dropdown-item"
                        onClick={closeUserMenu}
                        role="menuitem"
                      >
                        <span className="dropdown-icon">⚙️</span>
                        <span>Settings</span>
                      </Link>
                      
                      <Link 
                        to="/history" 
                        className="dropdown-item"
                        onClick={closeUserMenu}
                        role="menuitem"
                      >
                        <span className="dropdown-icon">📜</span>
                        <span>History</span>
                      </Link>
                      
                      <div className="dropdown-divider"></div>
                      
                      <button 
                        className="dropdown-item logout-item"
                        onClick={() => {
                          closeUserMenu();
                          onLogout();
                        }}
                        role="menuitem"
                      >
                        <span className="dropdown-icon">🚪</span>
                        <span>Logout</span>
                      </button>
                    </div>
                  )}
                </li>
              )}
            </ul>
          </div>
        </nav>
      </header>

      <main role="main" className="main-content">
        {children}
      </main>

      <footer className="app-footer" role="contentinfo">
        <p>&copy; 2024 Accessible Navigator. Empowering independence through accessible navigation.</p>
      </footer>
    </>
  );
}

function App() {
  const [showWelcome, setShowWelcome] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [settings, setSettings] = useState({
    voiceNavigation: false,
    highContrast: false,
    largeText: false,
    navigationMode: 'walking' // walking, driving, wheelchair
  });

  useEffect(() => {
    // Check if user is logged in
    const savedUser = localStorage.getItem('accessibleNavUser');
    if (savedUser) {
      try {
        const userData = JSON.parse(savedUser);
        if (userData.loggedIn) {
          setUser(userData);
          setIsAuthenticated(true);
          // Show welcome screen for authenticated users
          setShowWelcome(true);
        }
      } catch (error) {
        console.error('Error parsing user data:', error);
        localStorage.removeItem('accessibleNavUser');
      }
    }

    // Load settings from localStorage
    const savedSettings = localStorage.getItem('accessibleNavSettings');
    if (savedSettings) {
      setSettings(JSON.parse(savedSettings));
    }
  }, []);

  useEffect(() => {
    // Apply accessibility settings
    if (settings.highContrast) {
      document.body.classList.add('high-contrast');
    } else {
      document.body.classList.remove('high-contrast');
    }

    if (settings.largeText) {
      document.body.classList.add('large-text');
    } else {
      document.body.classList.remove('large-text');
    }
  }, [settings]);

  const handleLogin = (userData) => {
    setUser(userData);
    setIsAuthenticated(true);
    // Show welcome screen after login
    setShowWelcome(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('accessibleNavUser');
    setUser(null);
    setIsAuthenticated(false);
  };

  const updateSettings = (newSettings) => {
    setSettings(newSettings);
    localStorage.setItem('accessibleNavSettings', JSON.stringify(newSettings));
  };

  // Show welcome screen if flag is set
  if (showWelcome) {
    return (
      <Router>
        <Routes>
          <Route path="*" element={<WelcomeScreen onComplete={() => setShowWelcome(false)} />} />
        </Routes>
      </Router>
    );
  }

  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Login Route - Public */}
          <Route 
            path="/login" 
            element={
              isAuthenticated ? (
                <Navigate to="/" replace />
              ) : (
                <LoginScreen onLogin={handleLogin} />
              )
            } 
          />

          {/* Welcome Route - Can be accessed directly */}
          <Route 
            path="/welcome" 
            element={<WelcomeScreen onComplete={() => setShowWelcome(false)} />} 
          />

          {/* Protected Routes */}
          <Route
            path="/*"
            element={
              <ProtectedRoute isAuthenticated={isAuthenticated}>
                <MainLayout user={user} onLogout={handleLogout}>
                  <Routes>
                    <Route path="/" element={<HomeScreen settings={settings} />} />
                    <Route path="/map" element={<MapScreen settings={settings} />} />
                    <Route path="/history" element={<HistoryScreen settings={settings} />} />
                    <Route path="/profile" element={<ProfileScreen user={user} settings={settings} />} />
                    <Route path="/route-details" element={<RouteDetailsScreen settings={settings} />} />
                    <Route path="/settings" element={<SettingsScreen settings={settings} updateSettings={updateSettings} />} />
                  </Routes>
                </MainLayout>
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
