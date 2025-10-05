import React from 'react';
import './CurrentWeather.css';

const CurrentWeather = ({ data }) => {
  if (!data) return null;

  return (
    <div className="current-weather">
      <div className="weather-header">
        <h2 className="city-name">{data.name}, {data.sys.country}</h2>
        <p className="weather-description">{data.weather[0].description}</p>
      </div>
      
      <div className="weather-main">
        <div className="temperature-section">
          <img
            src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`}
            alt={data.weather[0].description}
            className="weather-icon"
          />
          <div className="temperature">{Math.round(data.main.temp)}°C</div>
        </div>
        
        <div className="weather-details">
          <div className="detail-item">
            <span className="detail-label">Feels like:</span>
            <span className="detail-value">{Math.round(data.main.feels_like)}°C</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Humidity:</span>
            <span className="detail-value">{data.main.humidity}%</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Wind:</span>
            <span className="detail-value">{data.wind.speed} m/s</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Pressure:</span>
            <span className="detail-value">{data.main.pressure} hPa</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CurrentWeather;