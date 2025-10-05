import React from 'react';
import './GeolocationButton.css';

const GeolocationButton = ({ onClick, disabled, permission }) => {
  const getButtonText = () => {
    if (disabled) return 'Location Blocked';
    return 'Use Current Location';
  };

  const getButtonTitle = () => {
    if (permission === 'denied') {
      return 'Location access denied. Please enable location permissions in your browser settings.';
    }
    return 'Get weather for your current location';
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`geolocation-button ${disabled ? 'disabled' : ''}`}
      title={getButtonTitle()}
    >
      <svg 
        className="geolocation-icon" 
        viewBox="0 0 24 24" 
        width="20" 
        height="20"
      >
        <path 
          fill="currentColor" 
          d="M12 8c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4zm8.94 3A8.994 8.994 0 0 0 13 3.06V1h-2v2.06A8.994 8.994 0 0 0 3.06 11H1v2h2.06A8.994 8.994 0 0 0 11 20.94V23h2v-2.06A8.994 8.994 0 0 0 20.94 13H23v-2h-2.06zM12 19c-3.87 0-7-3.13-7-7s3.13-7 7-7 7 3.13 7 7-3.13 7-7 7z"
        />
      </svg>
      {getButtonText()}
    </button>
  );
};

export default GeolocationButton;