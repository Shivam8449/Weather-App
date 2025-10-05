import React from 'react';
import './Error.css';

const Error = ({ message, onRetry }) => {
  return (
    <div className="error">
      <div className="error-icon">⚠️</div>
      <h3>Error</h3>
      <p>{message}</p>
      {onRetry && (
        <button onClick={onRetry} className="retry-button">
          Try Again
        </button>
      )}
    </div>
  );
};

export default Error;