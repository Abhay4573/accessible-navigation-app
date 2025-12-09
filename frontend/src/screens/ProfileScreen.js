import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getHistoryStats } from '../utils/historyUtils';
import './ProfileScreen.css';

function ProfileScreen({ user, settings }) {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    location: ''
  });
  const [historyStats, setHistoryStats] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Load user profile data
    const savedProfile = localStorage.getItem('accessibleNavProfile');
    if (savedProfile) {
      try {
        const profile = JSON.parse(savedProfile);
        setFormData(prev => ({
          ...prev,
          ...profile
        }));
      } catch (error) {
        console.error('Error loading profile:', error);
      }
    }

    // Load history statistics
    const stats = getHistoryStats();
    setHistoryStats(stats);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSave = () => {
    // Save profile data
    localStorage.setItem('accessibleNavProfile', JSON.stringify(formData));
    
    // Update user data
    const userData = JSON.parse(localStorage.getItem('accessibleNavUser'));
    userData.name = formData.name;
    userData.email = formData.email;
    localStorage.setItem('accessibleNavUser', JSON.stringify(userData));
    
    setIsEditing(false);

    if (settings.voiceNavigation) {
      speak('Profile updated successfully');
    }
  };

  const handleCancel = () => {
    // Reset to saved data
    const savedProfile = localStorage.getItem('accessibleNavProfile');
    if (savedProfile) {
      setFormData(JSON.parse(savedProfile));
    }
    setIsEditing(false);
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

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="profile-screen">
      <section className="profile-header" aria-labelledby="profile-heading">
        <div className="header-content">
          <div className="profile-avatar-section">
            <div className="profile-avatar-container">
              <div className="profile-avatar">👤</div>
              <div className="avatar-glow"></div>
            </div>
            <h2 id="profile-heading">{formData.name}</h2>
            <p className="user-email">{formData.email}</p>
            {user?.loginTime && (
              <p className="member-since">
                Member since {formatDate(user.loginTime)}
              </p>
            )}
          </div>
        </div>
      </section>

      <div className="profile-content">
        <div className="profile-main">
          {/* Account Information */}
          <section className="profile-card">
            <div className="card-header">
              <h3>Account Information</h3>
              {!isEditing ? (
                <button 
                  className="edit-btn"
                  onClick={() => setIsEditing(true)}
                  aria-label="Edit profile"
                >
                  ✏️ Edit Profile
                </button>
              ) : (
                <div className="edit-actions">
                  <button 
                    className="save-btn"
                    onClick={handleSave}
                    aria-label="Save changes"
                  >
                    ✓ Save
                  </button>
                  <button 
                    className="cancel-btn"
                    onClick={handleCancel}
                    aria-label="Cancel editing"
                  >
                    ✕ Cancel
                  </button>
                </div>
              )}
            </div>

            <div className="card-content">
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  disabled={!isEditing}
                  placeholder="Enter your full name"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  disabled={!isEditing}
                  placeholder="Enter your email"
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  disabled={!isEditing}
                  placeholder="Enter your phone number"
                />
              </div>

              <div className="form-group">
                <label htmlFor="location">Location</label>
                <input
                  type="text"
                  id="location"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  disabled={!isEditing}
                  placeholder="Enter your city or address"
                />
              </div>
            </div>
          </section>

          {/* Navigation Statistics */}
          <section className="profile-card">
            <div className="card-header">
              <h3>Navigation Statistics</h3>
              <button 
                className="view-btn"
                onClick={() => navigate('/history')}
                aria-label="View full history"
              >
                📊 View History
              </button>
            </div>

            <div className="card-content">
              {historyStats ? (
                <div className="stats-grid">
                  <div className="stat-item">
                    <div className="stat-icon">🗺️</div>
                    <div className="stat-details">
                      <span className="stat-value">{historyStats.total}</span>
                      <span className="stat-label">Total Trips</span>
                    </div>
                  </div>

                  <div className="stat-item">
                    <div className="stat-icon">🚶</div>
                    <div className="stat-details">
                      <span className="stat-value">{historyStats.modes.walking}</span>
                      <span className="stat-label">Walking</span>
                    </div>
                  </div>

                  <div className="stat-item">
                    <div className="stat-icon">🚗</div>
                    <div className="stat-details">
                      <span className="stat-value">{historyStats.modes.driving}</span>
                      <span className="stat-label">Driving</span>
                    </div>
                  </div>

                  <div className="stat-item">
                    <div className="stat-icon">♿</div>
                    <div className="stat-details">
                      <span className="stat-value">{historyStats.modes.wheelchair}</span>
                      <span className="stat-label">Wheelchair</span>
                    </div>
                  </div>

                  <div className="stat-item">
                    <div className="stat-icon">🧭</div>
                    <div className="stat-details">
                      <span className="stat-value">{historyStats.navigations}</span>
                      <span className="stat-label">Navigations</span>
                    </div>
                  </div>

                  <div className="stat-item">
                    <div className="stat-icon">🔍</div>
                    <div className="stat-details">
                      <span className="stat-value">{historyStats.searches}</span>
                      <span className="stat-label">Searches</span>
                    </div>
                  </div>
                </div>
              ) : (
                <p className="no-stats">No navigation history yet. Start exploring!</p>
              )}
            </div>
          </section>

          {/* Preferences */}
          <section className="profile-card">
            <div className="card-header">
              <h3>Current Preferences</h3>
              <button 
                className="view-btn"
                onClick={() => navigate('/settings')}
                aria-label="Go to settings"
              >
                ⚙️ Settings
              </button>
            </div>

            <div className="card-content">
              <div className="preference-list">
                <div className="preference-item">
                  <span className="preference-label">Voice Navigation</span>
                  <span className={`preference-value ${settings.voiceNavigation ? 'enabled' : 'disabled'}`}>
                    {settings.voiceNavigation ? '✓ Enabled' : '✕ Disabled'}
                  </span>
                </div>

                <div className="preference-item">
                  <span className="preference-label">High Contrast</span>
                  <span className={`preference-value ${settings.highContrast ? 'enabled' : 'disabled'}`}>
                    {settings.highContrast ? '✓ Enabled' : '✕ Disabled'}
                  </span>
                </div>

                <div className="preference-item">
                  <span className="preference-label">Large Text</span>
                  <span className={`preference-value ${settings.largeText ? 'enabled' : 'disabled'}`}>
                    {settings.largeText ? '✓ Enabled' : '✕ Disabled'}
                  </span>
                </div>

                <div className="preference-item">
                  <span className="preference-label">Navigation Mode</span>
                  <span className="preference-value mode">
                    {settings.navigationMode === 'walking' && '🚶 Walking'}
                    {settings.navigationMode === 'driving' && '🚗 Driving'}
                    {settings.navigationMode === 'wheelchair' && '♿ Wheelchair'}
                  </span>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Quick Actions Sidebar */}
        <aside className="profile-sidebar">
          <section className="profile-card quick-actions-card">
            <div className="card-header">
              <h3>Quick Actions</h3>
            </div>
            <div className="card-content">
              <button 
                className="quick-action-btn"
                onClick={() => navigate('/')}
              >
                <span className="action-icon">🏠</span>
                <span className="action-text">Go Home</span>
              </button>

              <button 
                className="quick-action-btn"
                onClick={() => navigate('/map')}
              >
                <span className="action-icon">🗺️</span>
                <span className="action-text">Open Map</span>
              </button>

              <button 
                className="quick-action-btn"
                onClick={() => navigate('/history')}
              >
                <span className="action-icon">📜</span>
                <span className="action-text">View History</span>
              </button>

              <button 
                className="quick-action-btn"
                onClick={() => navigate('/settings')}
              >
                <span className="action-icon">⚙️</span>
                <span className="action-text">Settings</span>
              </button>
            </div>
          </section>

          <section className="profile-card account-security-card">
            <div className="card-header">
              <h3>Account & Security</h3>
            </div>
            <div className="card-content">
              <button className="security-action-btn">
                <span className="action-icon">🔒</span>
                <span className="action-text">Change Password</span>
              </button>

              <button className="security-action-btn">
                <span className="action-icon">📧</span>
                <span className="action-text">Update Email</span>
              </button>

              <button className="security-action-btn danger">
                <span className="action-icon">🗑️</span>
                <span className="action-text">Delete Account</span>
              </button>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}

export default ProfileScreen;
