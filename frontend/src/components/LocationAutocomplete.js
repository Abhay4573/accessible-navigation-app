import React, { useState, useEffect, useRef } from 'react';
import './LocationAutocomplete.css';

function LocationAutocomplete({ 
  value, 
  onChange, 
  placeholder, 
  label, 
  id,
  required = false 
}) {
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [activeSuggestionIndex, setActiveSuggestionIndex] = useState(-1);
  const wrapperRef = useRef(null);
  const debounceTimer = useRef(null);

  // Close suggestions when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Fetch location suggestions
  const fetchSuggestions = async (query) => {
    if (query.length < 3) {
      setSuggestions([]);
      return;
    }

    setIsLoading(true);

    try {
      // Using Nominatim (OpenStreetMap) API - free and no API key required
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=5&addressdetails=1`,
        {
          headers: {
            'Accept': 'application/json',
          }
        }
      );

      if (response.ok) {
        const data = await response.json();
        const formattedSuggestions = data.map(item => ({
          name: item.display_name,
          lat: item.lat,
          lon: item.lon,
          type: item.type,
          address: {
            city: item.address?.city || item.address?.town || item.address?.village || '',
            state: item.address?.state || '',
            country: item.address?.country || ''
          }
        }));
        setSuggestions(formattedSuggestions);
        setShowSuggestions(true);
      }
    } catch (error) {
      console.error('Error fetching location suggestions:', error);
      // Fallback to local suggestions
      setSuggestions(getLocalSuggestions(query));
      setShowSuggestions(true);
    } finally {
      setIsLoading(false);
    }
  };

  // Fallback local suggestions (common places)
  const getLocalSuggestions = (query) => {
    const commonPlaces = [
      'Hospital',
      'Airport',
      'Train Station',
      'Bus Station',
      'Shopping Mall',
      'Central Park',
      'City Hall',
      'Library',
      'Museum',
      'Restaurant',
      'Hotel',
      'School',
      'University',
      'Church',
      'Temple',
      'Mosque',
      'Pharmacy',
      'Supermarket',
      'Police Station',
      'Fire Station'
    ];

    return commonPlaces
      .filter(place => place.toLowerCase().includes(query.toLowerCase()))
      .map(place => ({
        name: place,
        lat: null,
        lon: null,
        type: 'local',
        address: { city: '', state: '', country: '' }
      }))
      .slice(0, 5);
  };

  // Handle input change with debouncing
  const handleInputChange = (e) => {
    const inputValue = e.target.value;
    onChange(inputValue);
    setActiveSuggestionIndex(-1);

    // Clear previous timer
    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }

    // Set new timer for API call (wait 300ms after user stops typing)
    debounceTimer.current = setTimeout(() => {
      if (inputValue.trim()) {
        fetchSuggestions(inputValue);
      } else {
        setSuggestions([]);
        setShowSuggestions(false);
      }
    }, 300);
  };

  // Handle suggestion click
  const handleSuggestionClick = (suggestion) => {
    onChange(suggestion.name);
    setShowSuggestions(false);
    setSuggestions([]);
    setActiveSuggestionIndex(-1);
  };

  // Handle keyboard navigation
  const handleKeyDown = (e) => {
    if (!showSuggestions || suggestions.length === 0) return;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setActiveSuggestionIndex(prev => 
          prev < suggestions.length - 1 ? prev + 1 : prev
        );
        break;
      case 'ArrowUp':
        e.preventDefault();
        setActiveSuggestionIndex(prev => prev > 0 ? prev - 1 : -1);
        break;
      case 'Enter':
        e.preventDefault();
        if (activeSuggestionIndex >= 0 && activeSuggestionIndex < suggestions.length) {
          handleSuggestionClick(suggestions[activeSuggestionIndex]);
        }
        break;
      case 'Escape':
        setShowSuggestions(false);
        setActiveSuggestionIndex(-1);
        break;
      default:
        break;
    }
  };

  return (
    <div className="location-autocomplete" ref={wrapperRef}>
      <label htmlFor={id}>{label}</label>
      <div className="autocomplete-input-wrapper">
        <input
          type="text"
          id={id}
          value={value}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          onFocus={() => value.length >= 3 && suggestions.length > 0 && setShowSuggestions(true)}
          placeholder={placeholder}
          aria-label={label}
          aria-autocomplete="list"
          aria-controls={`${id}-suggestions`}
          aria-expanded={showSuggestions}
          required={required}
          autoComplete="off"
        />
        {isLoading && (
          <div className="loading-indicator" aria-live="polite">
            <span className="spinner">⏳</span>
          </div>
        )}
      </div>

      {showSuggestions && suggestions.length > 0 && (
        <ul 
          className="suggestions-list"
          id={`${id}-suggestions`}
          role="listbox"
          aria-label="Location suggestions"
        >
          {suggestions.map((suggestion, index) => (
            <li
              key={index}
              className={`suggestion-item ${index === activeSuggestionIndex ? 'active' : ''}`}
              onClick={() => handleSuggestionClick(suggestion)}
              role="option"
              aria-selected={index === activeSuggestionIndex}
              tabIndex={0}
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  handleSuggestionClick(suggestion);
                }
              }}
            >
              <div className="suggestion-icon">📍</div>
              <div className="suggestion-content">
                <div className="suggestion-name">{suggestion.name}</div>
                {suggestion.address.city && (
                  <div className="suggestion-address">
                    {suggestion.address.city}
                    {suggestion.address.state && `, ${suggestion.address.state}`}
                    {suggestion.address.country && `, ${suggestion.address.country}`}
                  </div>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}

      {showSuggestions && suggestions.length === 0 && !isLoading && value.length >= 3 && (
        <div className="no-suggestions" role="status">
          No locations found. Try a different search term.
        </div>
      )}
    </div>
  );
}

export default LocationAutocomplete;
