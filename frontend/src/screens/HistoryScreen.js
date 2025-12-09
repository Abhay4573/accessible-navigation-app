import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './HistoryScreen.css';

function HistoryScreen({ settings }) {
  const [history, setHistory] = useState([]);
  const [filteredHistory, setFilteredHistory] = useState([]);
  const [filterType, setFilterType] = useState('all'); // all, navigation, search
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('recent'); // recent, oldest, alphabetical
  const navigate = useNavigate();

  useEffect(() => {
    loadHistory();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [history, filterType, searchQuery, sortBy]);

  const loadHistory = () => {
    const savedHistory = localStorage.getItem('accessibleNavHistory');
    if (savedHistory) {
      try {
        const parsedHistory = JSON.parse(savedHistory);
        setHistory(parsedHistory);
      } catch (error) {
        console.error('Error loading history:', error);
        setHistory([]);
      }
    }
  };

  const applyFilters = () => {
    let filtered = [...history];

    // Filter by type
    if (filterType !== 'all') {
      filtered = filtered.filter(item => item.type === filterType);
    }

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(item => 
        item.destination?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.startLocation?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Sort
    if (sortBy === 'recent') {
      filtered.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    } else if (sortBy === 'oldest') {
      filtered.sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
    } else if (sortBy === 'alphabetical') {
      filtered.sort((a, b) => 
        (a.destination || '').localeCompare(b.destination || '')
      );
    }

    setFilteredHistory(filtered);
  };

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    const diffHours = Math.floor(diffTime / (1000 * 60 * 60));
    const diffMinutes = Math.floor(diffTime / (1000 * 60));

    if (diffMinutes < 1) return 'Just now';
    if (diffMinutes < 60) return `${diffMinutes} min ago`;
    if (diffHours < 24) return `${diffHours} hours ago`;
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined 
    });
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  const handleRepeatNavigation = (item) => {
    if (settings.voiceNavigation) {
      speak(`Repeating navigation to ${item.destination}`);
    }
    
    navigate('/map', {
      state: {
        destination: item.destination,
        startLocation: item.startLocation,
        mode: item.mode || settings.navigationMode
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

  const deleteHistoryItem = (id) => {
    const updatedHistory = history.filter(item => item.id !== id);
    setHistory(updatedHistory);
    localStorage.setItem('accessibleNavHistory', JSON.stringify(updatedHistory));
    
    if (settings.voiceNavigation) {
      speak('History item deleted');
    }
  };

  const clearAllHistory = () => {
    if (window.confirm('Are you sure you want to clear all history? This action cannot be undone.')) {
      setHistory([]);
      localStorage.removeItem('accessibleNavHistory');
      
      if (settings.voiceNavigation) {
        speak('All history cleared');
      }
    }
  };

  const exportHistory = () => {
    const dataStr = JSON.stringify(history, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `navigation-history-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);

    if (settings.voiceNavigation) {
      speak('History exported');
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'navigation':
        return '🗺️';
      case 'search':
        return '🔍';
      default:
        return '📍';
    }
  };

  const getModeIcon = (mode) => {
    switch (mode) {
      case 'walking':
        return '🚶';
      case 'driving':
        return '🚗';
      case 'wheelchair':
        return '♿';
      default:
        return '🚶';
    }
  };

  return (
    <div className="history-screen">
      <section className="history-header" aria-labelledby="history-heading">
        <div className="header-content">
          <div className="title-section">
            <h2 id="history-heading">Navigation History</h2>
            <p className="subtitle">Track and revisit your past journeys</p>
          </div>
          <div className="header-stats">
            <div className="stat-card">
              <span className="stat-icon">📊</span>
              <div className="stat-info">
                <span className="stat-value">{history.length}</span>
                <span className="stat-label">Total Trips</span>
              </div>
            </div>
            <div className="stat-card">
              <span className="stat-icon">🗺️</span>
              <div className="stat-info">
                <span className="stat-value">
                  {history.filter(h => h.type === 'navigation').length}
                </span>
                <span className="stat-label">Navigations</span>
              </div>
            </div>
            <div className="stat-card">
              <span className="stat-icon">🔍</span>
              <div className="stat-info">
                <span className="stat-value">
                  {history.filter(h => h.type === 'search').length}
                </span>
                <span className="stat-label">Searches</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="history-controls">
        <div className="search-filter-container">
          <div className="search-box">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search history..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search history"
            />
            {searchQuery && (
              <button 
                className="clear-search"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
              >
                ✕
              </button>
            )}
          </div>

          <div className="filter-buttons">
            <button
              className={`filter-btn ${filterType === 'all' ? 'active' : ''}`}
              onClick={() => setFilterType('all')}
              aria-pressed={filterType === 'all'}
            >
              📋 All
            </button>
            <button
              className={`filter-btn ${filterType === 'navigation' ? 'active' : ''}`}
              onClick={() => setFilterType('navigation')}
              aria-pressed={filterType === 'navigation'}
            >
              🗺️ Navigation
            </button>
            <button
              className={`filter-btn ${filterType === 'search' ? 'active' : ''}`}
              onClick={() => setFilterType('search')}
              aria-pressed={filterType === 'search'}
            >
              🔍 Searches
            </button>
          </div>

          <div className="sort-dropdown">
            <label htmlFor="sort-select" className="sr-only">Sort by</label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort history"
            >
              <option value="recent">Most Recent</option>
              <option value="oldest">Oldest First</option>
              <option value="alphabetical">A-Z</option>
            </select>
          </div>
        </div>

        <div className="action-buttons">
          <button 
            className="action-btn export-btn"
            onClick={exportHistory}
            disabled={history.length === 0}
            aria-label="Export history"
          >
            📥 Export
          </button>
          <button 
            className="action-btn clear-btn"
            onClick={clearAllHistory}
            disabled={history.length === 0}
            aria-label="Clear all history"
          >
            🗑️ Clear All
          </button>
        </div>
      </section>

      <section className="history-list" aria-labelledby="history-list-heading">
        <h3 id="history-list-heading" className="sr-only">History items</h3>
        {filteredHistory.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📭</div>
            <h3>No History Found</h3>
            <p>
              {searchQuery 
                ? 'No results match your search. Try different keywords.'
                : history.length === 0
                ? 'Start navigating to build your history!'
                : 'No items match the selected filter.'}
            </p>
            {history.length === 0 && (
              <button 
                className="start-navigation-btn"
                onClick={() => navigate('/')}
              >
                🧭 Start Navigating
              </button>
            )}
          </div>
        ) : (
          <div className="history-grid">
            {filteredHistory.map((item) => (
              <div key={item.id} className="history-card">
                <div className="card-header">
                  <div className="card-type">
                    <span className="type-icon">{getTypeIcon(item.type)}</span>
                    <span className="type-label">
                      {item.type === 'navigation' ? 'Navigation' : 'Search'}
                    </span>
                  </div>
                  <button
                    className="delete-btn"
                    onClick={() => deleteHistoryItem(item.id)}
                    aria-label={`Delete ${item.destination} from history`}
                  >
                    🗑️
                  </button>
                </div>

                <div className="card-content">
                  <div className="location-info">
                    <div className="location-row">
                      <span className="location-icon start-icon">📍</span>
                      <div className="location-text">
                        <span className="location-label">From</span>
                        <span className="location-value">
                          {item.startLocation || 'Current Location'}
                        </span>
                      </div>
                    </div>
                    <div className="location-divider"></div>
                    <div className="location-row">
                      <span className="location-icon end-icon">🎯</span>
                      <div className="location-text">
                        <span className="location-label">To</span>
                        <span className="location-value">{item.destination}</span>
                      </div>
                    </div>
                  </div>

                  <div className="card-meta">
                    <div className="meta-item">
                      <span className="meta-icon">🕒</span>
                      <span className="meta-text">
                        {formatDate(item.timestamp)}
                      </span>
                      <span className="meta-time">{formatTime(item.timestamp)}</span>
                    </div>
                    {item.mode && (
                      <div className="meta-item">
                        <span className="meta-icon">{getModeIcon(item.mode)}</span>
                        <span className="meta-text">
                          {item.mode.charAt(0).toUpperCase() + item.mode.slice(1)}
                        </span>
                      </div>
                    )}
                    {item.distance && (
                      <div className="meta-item">
                        <span className="meta-icon">📏</span>
                        <span className="meta-text">{item.distance}</span>
                      </div>
                    )}
                    {item.duration && (
                      <div className="meta-item">
                        <span className="meta-icon">⏱️</span>
                        <span className="meta-text">{item.duration}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="card-actions">
                  <button
                    className="repeat-btn"
                    onClick={() => handleRepeatNavigation(item)}
                    aria-label={`Repeat navigation to ${item.destination}`}
                  >
                    🔄 Repeat Navigation
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {filteredHistory.length > 0 && (
        <div className="history-footer">
          <p className="results-count">
            Showing {filteredHistory.length} of {history.length} 
            {history.length === 1 ? ' item' : ' items'}
          </p>
        </div>
      )}
    </div>
  );
}

export default HistoryScreen;
