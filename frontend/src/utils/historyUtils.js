// Utility functions for managing navigation history

/**
 * Saves a navigation or search entry to history
 * @param {Object} entry - The history entry to save
 * @param {string} entry.type - Type of entry: 'navigation' or 'search'
 * @param {string} entry.destination - Destination location
 * @param {string} entry.startLocation - Starting location
 * @param {string} entry.mode - Navigation mode (walking, driving, wheelchair)
 * @param {string} entry.distance - Distance of the route (optional)
 * @param {string} entry.duration - Duration of the route (optional)
 */
export const saveToHistory = (entry) => {
  try {
    // Get existing history
    const existingHistory = localStorage.getItem('accessibleNavHistory');
    let history = existingHistory ? JSON.parse(existingHistory) : [];

    // Create new history entry
    const historyEntry = {
      id: `history_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      type: entry.type || 'navigation',
      destination: entry.destination,
      startLocation: entry.startLocation,
      mode: entry.mode,
      distance: entry.distance || null,
      duration: entry.duration || null,
      timestamp: new Date().toISOString()
    };

    // Add to beginning of array (most recent first)
    history.unshift(historyEntry);

    // Limit history to last 100 entries to prevent excessive storage
    if (history.length > 100) {
      history = history.slice(0, 100);
    }

    // Save back to localStorage
    localStorage.setItem('accessibleNavHistory', JSON.stringify(history));

    return historyEntry;
  } catch (error) {
    console.error('Error saving to history:', error);
    return null;
  }
};

/**
 * Gets all history entries
 * @returns {Array} Array of history entries
 */
export const getHistory = () => {
  try {
    const history = localStorage.getItem('accessibleNavHistory');
    return history ? JSON.parse(history) : [];
  } catch (error) {
    console.error('Error getting history:', error);
    return [];
  }
};

/**
 * Deletes a specific history entry by ID
 * @param {string} id - The ID of the entry to delete
 * @returns {boolean} Success status
 */
export const deleteHistoryEntry = (id) => {
  try {
    const history = getHistory();
    const updatedHistory = history.filter(entry => entry.id !== id);
    localStorage.setItem('accessibleNavHistory', JSON.stringify(updatedHistory));
    return true;
  } catch (error) {
    console.error('Error deleting history entry:', error);
    return false;
  }
};

/**
 * Clears all history
 * @returns {boolean} Success status
 */
export const clearHistory = () => {
  try {
    localStorage.removeItem('accessibleNavHistory');
    return true;
  } catch (error) {
    console.error('Error clearing history:', error);
    return false;
  }
};

/**
 * Gets history statistics
 * @returns {Object} Statistics about the history
 */
export const getHistoryStats = () => {
  try {
    const history = getHistory();
    return {
      total: history.length,
      navigations: history.filter(h => h.type === 'navigation').length,
      searches: history.filter(h => h.type === 'search').length,
      modes: {
        walking: history.filter(h => h.mode === 'walking').length,
        driving: history.filter(h => h.mode === 'driving').length,
        wheelchair: history.filter(h => h.mode === 'wheelchair').length
      }
    };
  } catch (error) {
    console.error('Error getting history stats:', error);
    return {
      total: 0,
      navigations: 0,
      searches: 0,
      modes: { walking: 0, driving: 0, wheelchair: 0 }
    };
  }
};

/**
 * Gets recent history entries
 * @param {number} limit - Number of entries to return
 * @returns {Array} Array of recent history entries
 */
export const getRecentHistory = (limit = 5) => {
  try {
    const history = getHistory();
    return history.slice(0, limit);
  } catch (error) {
    console.error('Error getting recent history:', error);
    return [];
  }
};

/**
 * Searches history by query
 * @param {string} query - Search query
 * @returns {Array} Array of matching history entries
 */
export const searchHistory = (query) => {
  try {
    const history = getHistory();
    const lowerQuery = query.toLowerCase();
    return history.filter(entry =>
      entry.destination?.toLowerCase().includes(lowerQuery) ||
      entry.startLocation?.toLowerCase().includes(lowerQuery)
    );
  } catch (error) {
    console.error('Error searching history:', error);
    return [];
  }
};
