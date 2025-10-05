import React, { useState } from 'react';
import './SearchBar.css';

const SearchBar = ({ onSearch, onUseCurrentLocation, locationPermission }) => {
  const [city, setCity] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim()) {
      onSearch(city.trim());
      setCity('');
    }
  };

  return (
    <div className="search-bar">
      <div className="search-controls">
        <form onSubmit={handleSubmit} className="search-form">
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Enter city name..."
            className="search-input"
          />
          <button type="submit" className="search-button">
            Search
          </button>
        </form>
        
        <button 
          onClick={onUseCurrentLocation}
          className="location-button"
          disabled={locationPermission === 'denied'}
          title={locationPermission === 'denied' ? 'Location access denied. Please enable in browser settings.' : 'Use current location'}
        >
          <svg 
            className="location-icon" 
            viewBox="0 0 24 24" 
            width="20" 
            height="20"
          >
            <path 
              fill="currentColor" 
              d="M12 8c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4zm8.94 3A8.994 8.994 0 0 0 13 3.06V1h-2v2.06A8.994 8.994 0 0 0 3.06 11H1v2h2.06A8.994 8.994 0 0 0 11 20.94V23h2v-2.06A8.994 8.994 0 0 0 20.94 13H23v-2h-2.06zM12 19c-3.87 0-7-3.13-7-7s3.13-7 7-7 7 3.13 7 7-3.13 7-7 7z"
            />
          </svg>
          Current Location
        </button>
      </div>
    </div>
  );
};

export default SearchBar;